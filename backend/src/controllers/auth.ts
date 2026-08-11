import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { users } from "../db/repos.js";
import { env, isProduction } from "../config/env.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";

const loginSchema = z.object({
  body: z
    .object({
      email: z.string().email(),
      password: z.string().min(1),
    })
    .strict(),
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = loginSchema.parse(req).body;

  const user = await users.byEmail(email);
  if (!user) throw ApiError.unauthorized("Invalid credentials");

  const valid = await bcrypt.compare(password, String(user.passwordHash));
  if (!valid) throw ApiError.unauthorized("Invalid credentials");

  await users.setLastLogin(String(user._id), new Date());

  const token = jwt.sign(
    { sub: String(user._id), role: user.role, email: user.email },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn as never }
  );

  return res.json({
    token,
    user: {
      id: String(user._id),
      email: user.email,
      role: user.role,
      name: user.name,
    },
  });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as Request & { user?: { sub?: string } }).user?.sub;
  if (!userId) throw ApiError.unauthorized();

  const user = await users.byId(userId);
  if (!user) throw ApiError.notFound("User not found");

  return res.json({ user });
});

/** Ensures an admin account exists on boot (dev convenience; never in production). */
export async function ensureAdminUser(): Promise<void> {
  if (isProduction && env.adminPassword === "change-this-password") {
    console.warn("[auth] WARNING: using default admin password. Set ADMIN_PASSWORD.");
  }

  const existing = await users.byEmail(env.adminEmail);
  if (existing) return;

  const passwordHash = await bcrypt.hash(env.adminPassword, 10);
  await users.create({
    email: env.adminEmail,
    passwordHash,
    role: "admin",
    name: "Portfolio Admin",
  });
  console.log(`[auth] seeded admin user ${env.adminEmail}`);
}