import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { publishedNews } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL || "http://localhost:3000";
  const statics = ["", "/about", "/leadership", "/activities", "/news", "/resources", "/gallery", "/district-organisers", "/contact", "/privacy"].map((p) => ({
    url: base + p,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const [acts, news, albums] = await Promise.all([
    db.activity.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
    db.newsArticle.findMany({ where: publishedNews(), select: { slug: true, updatedAt: true } }),
    db.galleryAlbum.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
  ]);
  return [
    ...statics,
    ...acts.map((a) => ({ url: `${base}/activities/${a.slug}`, lastModified: a.updatedAt })),
    ...news.map((a) => ({ url: `${base}/news/${a.slug}`, lastModified: a.updatedAt })),
    ...albums.map((a) => ({ url: `${base}/gallery/${a.slug}`, lastModified: a.updatedAt })),
  ];
}
