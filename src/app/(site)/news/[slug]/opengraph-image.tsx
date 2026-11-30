import { db } from "@/lib/db";
import { publishedNews } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { ogCard, OG_SIZE } from "@/lib/og";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "DMK Legal Wing — news";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await db.newsArticle.findFirst({ where: { slug, ...publishedNews() } });
  return ogCard({
    kicker: "News & Updates",
    title: a?.title ?? "News & Updates",
    footer: a?.publishedAt ? formatDate(a.publishedAt, "en") : undefined,
  });
}
