import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { formatDate } from "@/lib/format";
import { GALLERY_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { EmptyState, PageHeader } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.gallery, description: "Photographs of DMK Legal Wing events, conferences and awareness programmes." };
}

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const category = GALLERY_CATEGORIES.some((c) => c.key === sp.category) ? sp.category! : "";
  const all = await db.galleryAlbum.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ sortOrder: "asc" }, { eventDate: "desc" }],
    include: {
      photos: { where: { published: true }, orderBy: { sortOrder: "asc" }, take: 1 },
      _count: { select: { photos: { where: { published: true } } } },
    },
  });
  const albums = all.filter((a) => a._count.photos > 0 && (!category || a.category === category));
  const usedCats = GALLERY_CATEGORIES.filter((c) => all.some((a) => a.category === c.key && a._count.photos > 0));

  return (
    <>
      <PageHeader
        variant="dark"
        crumbs={[
          { href: "/", label: t.home },
          { href: "/gallery", label: t.gallery },
        ]}
        eyebrow={lang === "ta" ? "புகைப்படக் காப்பகம்" : "Photography archive"}
        title={t.gallery}
        alt={lang === "ta" ? "Gallery" : "புகைப்படங்கள்"}
        lead={
          lang === "ta"
            ? "சட்டத்துறை நிகழ்வுகள், மாநாடுகள், விழிப்புணர்வு நிகழ்ச்சிகளின் புகைப்படப் பதிவுகள்."
            : "A photographic record of the Legal Wing's events, conferences and awareness programmes."
        }
      />
      <section className="section">
        <div className="wrap">
          {albums.length === 0 && !category ? (
            <EmptyState text={t.emptyGallery} />
          ) : (
            <>
              {usedCats.length > 1 && (
                <nav className="chips" aria-label={lang === "ta" ? "வகைகள்" : "Categories"}>
                  <Link href="/gallery" className="chip" aria-current={!category ? "true" : undefined}>
                    {t.allCategories}
                  </Link>
                  {usedCats.map((c) => (
                    <Link key={c.key} href={`/gallery?category=${c.key}`} className="chip" aria-current={category === c.key ? "true" : undefined}>
                      {c[lang]}
                    </Link>
                  ))}
                </nav>
              )}
              {albums.length === 0 ? (
                <p className="lead-text">{t.noResults}</p>
              ) : (
                <div className="album-grid" style={{ marginTop: "2.5rem" }}>
                  {albums.map((a, i) => (
                    <Link key={a.id} href={`/gallery/${a.slug}`} className="album-card" data-reveal="zoom" style={{ ["--d" as string]: i % 3 }}>
                      <div className="album-card__stack">{a.photos[0] && <img src={a.photos[0].url} alt="" loading="lazy" />}</div>
                      <div className="album-card__body">
                        <p className="meta">
                          <span>{catLabel(GALLERY_CATEGORIES, a.category, lang)}</span>
                          <span>
                            {a._count.photos} {t.photos}
                          </span>
                        </p>
                        <h2>{pick(lang, a.title, a.titleTa)}</h2>
                        {a.eventDate && <p className="meta">{formatDate(a.eventDate, lang)}</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
