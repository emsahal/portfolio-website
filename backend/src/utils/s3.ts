import fs from "node:fs";
import path from "node:path";
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "../config/env.js";

export const s3Bucket = env.s3Bucket;

export const s3 = new S3Client({
  forcePathStyle: true,
  endpoint: env.s3Endpoint || undefined,
  region: env.s3Region || undefined,
  credentials:
    env.s3AccessKeyId && env.s3SecretAccessKey
      ? {
          accessKeyId: env.s3AccessKeyId,
          secretAccessKey: env.s3SecretAccessKey,
        }
      : undefined,
});

export async function putObject(
  key: string,
  body: Buffer,
  contentType: string
): Promise<void> {
  await s3.send(
    new PutObjectCommand({
      Bucket: s3Bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  );
}

export async function objectExists(key: string): Promise<boolean> {
  try {
    await s3.send(new HeadObjectCommand({ Bucket: s3Bucket, Key: key }));
    return true;
  } catch {
    return false;
  }
}

export async function getObject(
  key: string
): Promise<{ body: Buffer; contentType?: string }> {
  const out = await s3.send(new GetObjectCommand({ Bucket: s3Bucket, Key: key }));
  const bytes = await out.Body?.transformToByteArray();
  return { body: Buffer.from(bytes ?? []), contentType: out.ContentType };
}

export async function presignedGetUrl(
  key: string,
  expiresIn = 3600
): Promise<string> {
  return getSignedUrl(
    s3,
    new GetObjectCommand({ Bucket: s3Bucket, Key: key }),
    { expiresIn }
  );
}

// Upload files that were previously stored on local disk so existing
// /uploads/... URLs keep working after switching to S3.
export async function migrateLocalUploadsToS3(
  dir: string
): Promise<{ uploaded: number; skipped: number }> {
  let uploaded = 0;
  let skipped = 0;
  let entries: string[] = [];
  try {
    entries = fs.readdirSync(dir).filter((f) => fs.statSync(path.join(dir, f)).isFile());
  } catch {
    return { uploaded, skipped };
  }
  for (const file of entries) {
    const key = `uploads/${file}`;
    try {
      if (await objectExists(key)) {
        skipped += 1;
        continue;
      }
      const body = fs.readFileSync(path.join(dir, file));
      const ext = path.extname(file).toLowerCase();
      const contentType = EXT_TO_MIME[ext] ?? "application/octet-stream";
      await putObject(key, body, contentType);
      uploaded += 1;
    } catch (err) {
      console.warn(`[s3:migrate] skipped ${file}:`, (err as Error).message);
    }
  }
  return { uploaded, skipped };
}

const EXT_TO_MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};