import { db } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { ogCard, OG_SIZE } from "@/lib/og";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "DMK Legal Wing — activity";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await db.activity.findFirst({ where: { slug, status: "PUBLISHED" } });
  return ogCard({
    kicker: "Activities",
    title: a?.title ?? "Activities",
    footer: a ? [formatDate(a.date, "en"), a.location].filter(Boolean).join(" · ") : undefined,
  });
}
