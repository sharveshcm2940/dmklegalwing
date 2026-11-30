import { db } from "./db";
import { slugify } from "./format";

export async function uniqueSlug(model: "activity" | "newsArticle" | "galleryAlbum", base: string, excludeId?: string) {
  const root = slugify(base);
  let slug = root;
  for (let i = 2; ; i++) {
    const where = { slug, ...(excludeId ? { id: { not: excludeId } } : {}) };
    const hit =
      model === "activity"
        ? await db.activity.findFirst({ where, select: { id: true } })
        : model === "newsArticle"
          ? await db.newsArticle.findFirst({ where, select: { id: true } })
          : await db.galleryAlbum.findFirst({ where, select: { id: true } });
    if (!hit) return slug;
    slug = `${root}-${i}`;
  }
}
