import type { Request, Response } from "express";
import { z } from "zod";
import { contactMessages, type IdRow } from "../db/repos.js";
import { asyncHandler } from "../utils/async-handler.js";

const contactSchema = z.object({
  body: z
    .object({
      name: z.string().trim().min(1).max(120),
      email: z.string().trim().email().max(200),
      message: z.string().trim().min(1).max(4000),
    })
    .strict(),
});

export const submitContact = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, message } = contactSchema.parse(req).body;
  const entry = await contactMessages.create({ name, email, message, source: "form" });
  return res.status(201).json({ ok: true, id: String((entry as IdRow)._id) });
});