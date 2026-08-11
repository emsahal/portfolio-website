import type { Request, Response } from "express";
import { projects, blogs } from "../db/repos.js";
import { asyncHandler } from "../utils/async-handler.js";

export const overview = asyncHandler(async (_req: Request, res: Response) => {
  const [
    totalProjects,
    publishedProjects,
    draftProjects,
    pendingProjectReviews,
    totalBlogs,
    publishedBlogs,
    pendingBlogReviews,
  ] = await Promise.all([
    projects.count(),
    projects.count({ status: "PUBLISHED" }),
    projects.count({ statusNotIn: ["PUBLISHED", "REJECTED", "ARCHIVED"] }),
    projects.count({ status: "REVIEW" }),
    blogs.count(),
    blogs.count({ status: "PUBLISHED" }),
    blogs.count({ status: "REVIEW" }),
  ]);

  res.json({
    counts: {
      totalProjects,
      publishedProjects,
      draftProjects,
      pendingProjectReviews,
      totalBlogs,
      publishedBlogs,
      pendingBlogReviews,
    },
    lastSync: null,
  });
});