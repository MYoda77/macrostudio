import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { POSTS } from "@/lib/posts";

const BASE_URL = "https://www.macrostudio.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/work",
    "/studio",
    "/engage",
    "/contact",
    "/blog",
    "/privacy",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
  }));

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${BASE_URL}/work/${p.slug}`,
    lastModified: new Date(),
  }));

  const postRoutes: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: p.date,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
