import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { formatDate } from "@/lib/format";
import { GALLERY_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { Arrow, PageHeader } from "@/components/site/ui";
import PhotoGrid from "@/components/site/PhotoGrid";

export const dynamic = "force-dynamic";
type P = Promise<{ slug: string }>;

const load = (slug: string) =>
  db.galleryAlbum.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { photos: { where: { published: true }, orderBy: { sortOrder: "asc" } } },
  });

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const a = await load((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.description || undefined, openGraph: { images: a.photos[0] ? [a.photos[0].url] : undefined } };
}

export default async function AlbumPage({ params }: { params: P }) {
  const a = await load((await params).slug);
  if (!a) notFound();
  const { lang, t } = await getDict();
  return (
    <>
      <PageHeader
        variant="dark"
        crumbs={[
          { href: "/", label: t.home },
          { href: "/gallery", label: t.gallery },
          { href: `/gallery/${a.slug}`, label: pick(lang, a.title, a.titleTa) },
        ]}
        eyebrow={`${catLabel(GALLERY_CATEGORIES, a.category, lang)}${a.eventDate ? " · " + formatDate(a.eventDate, lang) : ""}`}
        title={pick(lang, a.title, a.titleTa)}
        lead={a.description || undefined}
      />
      <section className="section">
        <div className="wrap">
          <PhotoGrid
            photos={a.photos.map((p) => ({
              id: p.id,
              url: p.url,
              width: p.width,
              height: p.height,
              caption: pick(lang, p.caption, p.captionTa),
              date: formatDate(p.createdAt, lang),
            }))}
            labels={{ close: t.close, previous: t.previous, next: t.next }}
          />
          <p style={{ marginTop: "3rem" }}>
            <Link href="/gallery" className="link-arrow link-arrow--back">
              <Arrow /> {t.backTo} {t.gallery}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
