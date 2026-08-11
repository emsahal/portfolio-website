import type { Request, Response } from "express";
import { projects, blogs } from "../db/repos.js";
import type { Row } from "../config/db.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import { pickCategory } from "../utils/helpers.js";

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((v) => String(v ?? ""));
}

function asLinks(value: unknown): { github?: string; live?: string } {
  if (value === null || typeof value !== "object") return {};
  const links = value as Record<string, unknown>;
  return {
    github: typeof links.github === "string" ? links.github : undefined,
    live: typeof links.live === "string" ? links.live : undefined,
  };
}

function asBlockList(value: unknown): { title: string; description: string }[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is Record<string, unknown> => Boolean(v) && typeof v === "object")
    .map((v) => ({ title: String(v.title ?? ""), description: String(v.description ?? "") }));
}

function asMetrics(value: unknown): { value: string; label: string }[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is Record<string, unknown> => Boolean(v) && typeof v === "object")
    .map((v) => ({ value: String(v.value ?? ""), label: String(v.label ?? "") }));
}

export function toPublicProject(row: Row) {
  const images = Array.isArray(row.images) ? row.images.map(String) : [];
  const links = asLinks(row.links);
  const related = asStringArray(row.related);
  return {
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    tagline: String(row.tagline ?? ""),
    summary: String(row.summary ?? ""),
    category: pickCategory(String(row.category ?? ""), "Development"),
    featured: Boolean(row.featured),
    status: String(row.status ?? "DRAFT"),
    role: String(row.role ?? ""),
    year: String(row.year ?? ""),
    links,
    images,
    image: images[0],
    description: String(row.description ?? ""),
    problem: String(row.problem ?? ""),
    solution: String(row.solution ?? ""),
    features: asStringArray(row.features),
    technologies: asStringArray(row.technologies),
    architecture: asBlockList(row.architecture),
    challenges: asBlockList(row.challenges),
    outcome: String(row.outcome ?? ""),
    metrics: asMetrics(row.metrics),
    related,
    seo: {
      title: String(row.seoTitle ?? row.title ?? ""),
      description: String(row.seoDescription ?? row.summary ?? ""),
    },
  };
}

export const listPublishedProjects = asyncHandler(async (_req: Request, res: Response) => {
  const rows = await projects.listPublished();
  return res.json({ projects: rows.map(toPublicProject) });
});

export const getPublishedProject = asyncHandler(async (req: Request, res: Response) => {
  const slug = String(req.params.slug ?? "");
  const row = await projects.bySlug(slug);
  if (!row || String(row.status) !== "PUBLISHED") throw ApiError.notFound("Project not found");
  return res.json({ project: toPublicProject(row) });
});

export function toPublicBlog(row: Row) {
  const content = Array.isArray(row.content) ? row.content : [];
  return {
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    description: String(row.description ?? ""),
    category: String(row.category ?? ""),
    readingMinutes: Number(row.readingMinutes ?? 0),
    publishedAt: String(row.publishedAt ?? ""),
    coverImage: String(row.coverImage ?? ""),
    image: String(row.coverImage ?? ""),
    content,
    takeaways: asStringArray(row.takeaways),
    related: asStringArray(row.related),
    seo: {
      title: String(row.seoTitle ?? row.title ?? ""),
      description: String(row.seoDescription ?? row.description ?? ""),
    },
  };
}

export const listPublishedBlogs = asyncHandler(async (_req: Request, res: Response) => {
  const rows = await blogs.listPublished();
  return res.json({ blogs: rows.map(toPublicBlog) });
});

export const getPublishedBlog = asyncHandler(async (req: Request, res: Response) => {
  const slug = String(req.params.slug ?? "");
  const row = await blogs.bySlug(slug);
  if (!row || String(row.status) !== "PUBLISHED") throw ApiError.notFound("Blog not found");
  return res.json({ blog: toPublicBlog(row) });
});