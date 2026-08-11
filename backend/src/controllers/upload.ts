import crypto from "node:crypto";
import path from "node:path";
import type { Request, Response } from "express";
import multer from "multer";
import { ApiError } from "../utils/api-error.js";
import { getObject, putObject } from "../utils/s3.js";

const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml", "image/avif"]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED.has(file.mimetype)) return cb(null, true);
    cb(ApiError.badRequest(`Unsupported file type: ${file.mimetype}`));
  },
});

export const uploadImage = [
  upload.single("file"),
  async (req: Request, res: Response) => {
    if (!req.file) throw ApiError.badRequest("No file uploaded");
    const ext = path.extname(req.file.originalname).toLowerCase().slice(0, 10) || ".png";
    const filename = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    const key = `uploads/${filename}`;
    await putObject(key, req.file.buffer, req.file.mimetype);
    return res.status(201).json({ url: `/uploads/${filename}`, filename });
  },
];

export const getUpload = async (req: Request, res: Response) => {
  const filename = req.params.file;
  try {
    const { body, contentType } = await getObject(`uploads/${filename}`);
    res.setHeader("Content-Type", contentType ?? "application/octet-stream");
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    return res.send(body);
  } catch {
    throw ApiError.notFound("File not found");
  }
};

export default upload;