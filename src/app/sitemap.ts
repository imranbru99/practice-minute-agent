import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const PATHS = [
  "/",
  "/stand",
  "/worked-week",
  "/pieces",
  "/features",
  "/pricing",
  "/about",
  "/faq",
  "/contact",
  "/blog",
  "/login",
  "/register",
  "/privacy",
  "/terms",
  "/accessibility",
  "/disclaimer",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const now = new Date();
  const pages: MetadataRoute.Sitemap = PATHS.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
  try {
    const posts = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });
    for (const post of posts) {
      pages.push({
        url: `${base}/blog/${post.slug}`,
        lastModified: post.updatedAt,
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  } catch {
    return pages;
  }
  return pages;
}
