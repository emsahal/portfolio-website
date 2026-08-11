import type { MetadataRoute } from "next";
import { getPublishedBlogs } from "@/content/blogs";
import { getPublishedProjects } from "@/content/projects";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [publishedProjects, publishedBlogs] = await Promise.all([
    getPublishedProjects(),
    getPublishedBlogs(),
  ]);

  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...publishedProjects.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...publishedBlogs.map((blog) => ({
      url: `${site.url}/blog/${blog.slug}`,
      lastModified: new Date(blog.publishedAt),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}