import type { Request, Response } from "express";
import { z } from "zod";
import { blogs } from "../db/repos.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import { slugify, uniqueSlug } from "../utils/helpers.js";

const createSchema = z.object({
  body: z.object({ title: z.string().min(1), slug: z.string().optional() }).passthrough(),
});

const updateSchema = z.object({
  body: z.record(z.string(), z.unknown()),
});
const statusSchema = z.object({
  body: z.object({ status: z.enum(["DRAFT", "REVIEW", "APPROVED", "PUBLISHED", "REJECTED", "HIDDEN", "ARCHIVED"]) }).strict(),
});

function normalizeBlocks(blocks: unknown): unknown[] {
  if (!Array.isArray(blocks)) return [];
  return blocks
    .filter((b): b is Record<string, unknown> => Boolean(b) && typeof b === "object")
    .map((b) => ({
      type: String(b.type ?? "paragraph"),
      text: typeof b.text === "string" ? b.text : "",
      level: typeof b.level === "number" ? b.level : 2,
      ordered: Boolean(b.ordered),
      items: Array.isArray(b.items) ? b.items.map(String) : [],
      code: typeof b.code === "string" ? b.code : "",
      language: typeof b.language === "string" ? b.language : "",
    }));
}

export const listBlogs = asyncHandler(async (req: Request, res: Response) => {
  const { status, q } = req.query as Record<string, string | undefined>;
  const blogList = await blogs.list({ status, q });
  return res.json({ blogs: blogList });
});

export const getBlog = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogs.byId(String(req.params._id ?? ""));
  if (!blog) throw ApiError.notFound("Blog not found");
  return res.json({ blog });
});

const BLOG_FIELDS = [
  "title", "slug", "description", "category", "readingMinutes", "publishedAt",
  "coverImage", "content", "takeaways", "status", "seoTitle", "seoDescription",
];

export const createBlog = asyncHandler(async (req: Request, res: Response) => {
  const body = createSchema.parse(req).body;
  const title = String(body.title ?? "").trim();
  if (!title) throw ApiError.badRequest("title is required");

  const existingSlugs = new Set(await blogs.allSlugs());
  const finalSlug = body.slug && !existingSlugs.has(String(body.slug))
    ? slugify(String(body.slug))
    : uniqueSlug(title, existingSlugs);

  const patch: Record<string, unknown> = {};
  for (const key of BLOG_FIELDS) {
    if (key in body && key !== "slug" && key !== "title") patch[key] = body[key];
  }
  if ("content" in patch) patch["content"] = normalizeBlocks(patch["content"]);

  const blog = await blogs.create({
    ...patch,
    title,
    slug: finalSlug,
    status: String(body.status ?? "DRAFT"),
    seoTitle: typeof body.seoTitle === "string" && body.seoTitle ? body.seoTitle : title,
  });
  return res.status(201).json({ blog });
});

export const updateBlog = asyncHandler(async (req: Request, res: Response) => {
  const { body } = updateSchema.parse(req);
  const allowed = [
    "title", "description", "category", "readingMinutes", "publishedAt",
    "coverImage", "content", "takeaways", "sourceUrl", "draftNotes",
    "seoTitle", "seoDescription",
  ];

  const patch: Record<string, unknown> = {};
  for (const key of allowed) {
    if (key in body) {
      patch[key] = key === "content" ? normalizeBlocks(body[key]) : body[key];
    }
  }
  if (typeof body.slug === "string" && body.slug.trim()) {
    patch.slug = slugify(body.slug);
  }

  const blog = await blogs.update(String(req.params._id ?? ""), patch);
  if (!blog) throw ApiError.notFound("Blog not found");
  return res.json({ blog });
});

export const setStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status } = statusSchema.parse(req).body;
  let blog = await blogs.update(String(req.params._id ?? ""), { status });
  if (!blog) throw ApiError.notFound("Blog not found");

  if (status === "PUBLISHED" && !blog.publishedAt) {
    blog = await blogs.update(String(req.params._id ?? ""), { publishedAt: new Date(), status });
  }
  return res.json({ blog });
});

export const deleteBlog = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogs.remove(String(req.params._id ?? ""));
  if (!blog) throw ApiError.notFound("Blog not found");
  return res.json({ ok: true });
});