import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { ApiError } from "../utils/api-error.js";

interface JwtPayload {
  sub: string;
  role: string;
  email: string;
}

export interface AuthedRequest extends Request {
  user?: JwtPayload;
}

function readToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) {
    return header.slice(7);
  }
  return null;
}

export function requireAuth(
  req: AuthedRequest,
  _res: Response,
  next: NextFunction
) {
  const token = readToken(req);
  if (!token) return next(ApiError.unauthorized("Missing access token"));

  try {
    const payload = jwt.verify(token, env.jwtSecret) as JwtPayload;
    if (!payload.sub) throw new Error("Invalid payload");
    req.user = payload;
    return next();
  } catch {
    return next(ApiError.unauthorized("Invalid or expired token"));
  }
}

export function requireAdmin(
  req: AuthedRequest,
 _res: Response,
  next: NextFunction
) {
  if (!req.user) return next(ApiError.unauthorized());
  if (req.user.role !== "admin") return next(ApiError.forbidden("Admin role required"));
  return next();
}