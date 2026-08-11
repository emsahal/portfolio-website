import type { Request, Response } from "express";
import { z } from "zod";
import { projects } from "../db/repos.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import { slugify, uniqueSlug } from "../utils/helpers.js";
import type { Row } from "../config/db.js";

const PROJECT_FIELDS = [
  "title", "slug", "tagline", "summary", "category", "role", "year", "links",
  "images", "description", "problem", "solution", "features", "technologies",
  "architecture", "challenges", "outcome", "metrics", "related", "seoTitle",
  "seoDescription", "status", "featured",
];

const createSchema = z.object({
  body: z
    .object({
      title: z.string().min(1),
      slug: z.string().optional(),
      category: z.string().optional(),
      year: z.string().optional(),
      status: z.string().optional(),
    })
    .passthrough(),
});

const updateSchema = z.object({
  body: z.record(z.string(), z.unknown()),
});

const statusSchema = z.object({
  body: z.object({ status: z.enum(["DRAFT", "REVIEW", "APPROVED", "PUBLISHED", "REJECTED", "HIDDEN", "ARCHIVED"]) }).strict(),
});

const featuredSchema = z.object({
  body: z.object({ featured: z.boolean() }).strict(),
});

export const listProjects = asyncHandler(async (req: Request, res: Response) => {
  const { status, featured, source, q } = req.query as Record<string, string | undefined>;

  const projectsList = await projects.list({
    status,
    featured: featured === "true" ? true : undefined,
    source,
    q,
  });
  return res.json({ projects: projectsList });
});

export const getProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await projects.byId(String(req.params._id ?? ""));
  if (!project) throw ApiError.notFound("Project not found");
  return res.json({ project });
});

export const createProject = asyncHandler(async (req: Request, res: Response) => {
  const body = createSchema.parse(req).body;

  const title = String(body.title ?? "").trim();
  if (!title) throw ApiError.badRequest("title is required");

  const existingSlugs = new Set(await projects.allSlugs());
  const finalSlug = body.slug && !existingSlugs.has(String(body.slug))
    ? slugify(String(body.slug))
    : uniqueSlug(title, existingSlugs);

  const patch: Record<string, unknown> = {};
  for (const key of PROJECT_FIELDS) {
    if (key in body && key !== "slug" && key !== "title") patch[key] = body[key];
  }

  const project = await projects.create({
    ...patch,
    title,
    slug: finalSlug,
    category: String(body.category ?? "Web"),
    year: String(body.year ?? String(new Date().getFullYear())),
    status: String(body.status ?? "DRAFT"),
    seoTitle: typeof body.seoTitle === "string" && body.seoTitle ? body.seoTitle : title,
  });
  return res.status(201).json({ project });
});

export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  const { body } = updateSchema.parse(req);
  const allowed = [
    "title", "tagline", "summary", "category", "role", "year", "links",
    "description", "problem", "solution", "features", "technologies",
    "architecture", "challenges", "outcome", "metrics", "images",
    "related", "seoTitle", "seoDescription", "draftNotes",
  ];

  const patch: Record<string, unknown> = {};
  for (const key of allowed) {
    if (key in body) patch[key] = body[key];
  }

  if (typeof body.slug === "string" && body.slug.trim()) {
    patch.slug = slugify(body.slug);
  }

  const project = await projects.update(String(req.params._id ?? ""), patch);
  if (!project) throw ApiError.notFound("Project not found");

  return res.json({ project });
});

export const setStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status } = statusSchema.parse(req).body;
  const project = await projects.update(String(req.params._id ?? ""), { status });
  if (!project) throw ApiError.notFound("Project not found");
  return res.json({ project });
});

export const setFeatured = asyncHandler(async (req: Request, res: Response) => {
  const { featured } = featuredSchema.parse(req).body;
  const project = await projects.update(String(req.params._id ?? ""), { featured });
  if (!project) throw ApiError.notFound("Project not found");
  return res.json({ project });
});

export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await projects.remove(String(req.params._id ?? ""));
  if (!project) throw ApiError.notFound("Project not found");
  return res.json({ ok: true });
});