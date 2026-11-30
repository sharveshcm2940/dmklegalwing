import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { formatDate, renderRichText, excerpt } from "@/lib/format";
import { NEWS_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { publishedNews } from "@/lib/content";
import { Arrow } from "@/components/site/ui";
import ShareLinks from "@/components/site/ShareLinks";

export const dynamic = "force-dynamic";
type P = Promise<{ slug: string }>;

const load = (slug: string) => db.newsArticle.findFirst({ where: { slug, ...publishedNews() } });

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const a = await load((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: excerpt(a.excerpt, 160),
    openGraph: {
      type: "article",
      title: a.title,
      description: excerpt(a.excerpt, 160),
      publishedTime: a.publishedAt?.toISOString(),
      // Without a photograph, the generated share card (opengraph-image.tsx) is used.
      ...(a.coverImage ? { images: [a.coverImage] } : {}),
    },
  };
}

export default async function NewsDetail({ params }: { params: P }) {
  const a = await load((await params).slug);
  if (!a) notFound();
  const { lang, t } = await getDict();
  const related = await db.newsArticle.findMany({
    where: { ...publishedNews(), id: { not: a.id }, category: a.category },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });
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
                <Link href="/news">{t.news}</Link>
              </li>
              <li>
                <span aria-current="page">{catLabel(NEWS_CATEGORIES, a.category, lang)}</span>
              </li>
            </ol>
          </nav>
          <p className="eyebrow">{catLabel(NEWS_CATEGORIES, a.category, lang)}</p>
          <h1 className="detail-title">{pick(lang, a.title, a.titleTa)}</h1>
          <p className="lead-text" style={{ maxWidth: "48rem" }}>
            {pick(lang, a.excerpt, a.excerptTa)}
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
              <dt>{t.published}</dt>
              <dd>
                <time dateTime={a.publishedAt?.toISOString()}>{formatDate(a.publishedAt, lang)}</time>
              </dd>
            </div>
          </dl>
          <ShareLinks url={`${site}/news/${a.slug}`} title={a.title} label={t.share} />
        </aside>
        <div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: renderRichText(pick(lang, a.body, a.bodyTa)) }} />
          <p style={{ marginTop: "3rem" }}>
            <Link href="/news" className="link-arrow link-arrow--back">
              <Arrow /> {t.backTo} {t.news}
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
                  <p className="meta">{formatDate(r.publishedAt, lang)}</p>
                  <h3 className="card-title">
                    <Link href={`/news/${r.slug}`}>{pick(lang, r.title, r.titleTa)}</Link>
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
