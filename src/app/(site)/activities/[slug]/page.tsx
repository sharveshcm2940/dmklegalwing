import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { formatDate, renderRichText, excerpt } from "@/lib/format";
import { ACTIVITY_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { Arrow } from "@/components/site/ui";
import PhotoGrid from "@/components/site/PhotoGrid";
import ShareLinks from "@/components/site/ShareLinks";

export const dynamic = "force-dynamic";
type P = Promise<{ slug: string }>;

async function load(slug: string) {
  return db.activity.findFirst({ where: { slug, status: "PUBLISHED" }, include: { images: { orderBy: { sortOrder: "asc" } } } });
}

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const a = await load((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: excerpt(a.summary, 160),
    openGraph: {
      type: "article",
      title: a.title,
      description: excerpt(a.summary, 160),
      // Without a photograph, the generated share card (opengraph-image.tsx) is used.
      ...(a.coverImage ? { images: [a.coverImage] } : {}),
    },
  };
}

export default async function ActivityDetail({ params }: { params: P }) {
  const { slug } = await params;
  const a = await load(slug);
  if (!a) notFound();
  const { lang, t } = await getDict();
  const related = await db.activity.findMany({
    where: { status: "PUBLISHED", id: { not: a.id }, category: a.category },
    orderBy: { date: "desc" },
    take: 3,
  });
  const body = pick(lang, a.body, a.bodyTa);
  const site = process.env.SITE_URL || "http://localhost:3000";

  return (
    <article>
      <header className="detail-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li>
                <Link href="/">{t.home}</Link>
              </li>
              <li>
                <Link href="/activities">{t.activities}</Link>
              </li>
              <li>
                <span aria-current="page">{catLabel(ACTIVITY_CATEGORIES, a.category, lang)}</span>
              </li>
            </ol>
          </nav>
          <p className="eyebrow">{catLabel(ACTIVITY_CATEGORIES, a.category, lang)}</p>
          <h1 className="detail-title">{pick(lang, a.title, a.titleTa)}</h1>
          <p className="lead-text" style={{ maxWidth: "48rem" }}>
            {pick(lang, a.summary, a.summaryTa)}
          </p>
          {a.coverImage && (
            <figure className="detail-cover">
              <img src={a.coverImage} alt={a.coverAlt || ""} />
              {a.coverAlt && <figcaption>{a.coverAlt}</figcaption>}
            </figure>
          )}
        </div>
      </header>

      <div className="wrap detail-layout">
        <aside className="detail-aside">
          <dl>
            <div>
              <dt>{t.date}</dt>
              <dd>
                <time dateTime={a.date.toISOString()}>{formatDate(a.date, lang)}</time>
              </dd>
            </div>
            {a.location && (
              <div>
                <dt>{t.location}</dt>
                <dd>{pick(lang, a.location, a.locationTa)}</dd>
              </div>
            )}
            {a.images.length > 0 && (
              <div>
                <dt>{t.gallery}</dt>
                <dd>
                  {a.images.length} {t.photos}
                </dd>
              </div>
            )}
          </dl>
          <ShareLinks url={`${site}/activities/${a.slug}`} title={a.title} label={t.share} />
        </aside>
        <div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: renderRichText(body) }} />
          {a.images.length > 0 && (
            <div style={{ marginTop: "3rem" }}>
              <PhotoGrid
                photos={a.images.map((i) => ({ id: i.id, url: i.url, width: i.width, height: i.height, caption: i.caption || "" }))}
                labels={{ close: t.close, previous: t.previous, next: t.next }}
              />
            </div>
          )}
          <p style={{ marginTop: "3rem" }}>
            <Link href="/activities" className="link-arrow link-arrow--back">
              <Arrow /> {t.backTo} {t.activities}
            </Link>
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related">
          <div className="wrap">
            <h2>{t.related}</h2>
            <div className="related-grid">
              {related.map((r) => (
                <div key={r.id} className="related-item">
                  <p className="meta">{formatDate(r.date, lang)}</p>
                  <h3 className="card-title">
                    <Link href={`/activities/${r.slug}`}>{pick(lang, r.title, r.titleTa)}</Link>
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
