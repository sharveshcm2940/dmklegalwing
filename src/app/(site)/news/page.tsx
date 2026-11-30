import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { formatDate } from "@/lib/format";
import { NEWS_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { publishedNews } from "@/lib/content";
import { Arrow, EmptyState, PageHeader, Pagination } from "@/components/site/ui";

export const dynamic = "force-dynamic";
const PER_PAGE = 9;

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.news, description: "News, announcements and press releases from the DMK Legal Wing." };
}

type SP = Promise<{ q?: string; category?: string; page?: string }>;

export default async function NewsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const q = (sp.q || "").trim().slice(0, 100);
  const category = NEWS_CATEGORIES.some((c) => c.key === sp.category) ? sp.category! : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const filtered = !!(q || category);

  const where: Prisma.NewsArticleWhereInput = { ...publishedNews() };
  if (category) where.category = category;
  if (q) where.OR = [{ title: { contains: q } }, { titleTa: { contains: q } }, { excerpt: { contains: q } }, { body: { contains: q } }];

  const featured =
    !filtered && page === 1
      ? await db.newsArticle.findFirst({ where: { ...publishedNews(), featured: true }, orderBy: { publishedAt: "desc" } })
      : null;
  if (featured) where.id = { not: featured.id };

  const [total, items, any] = await Promise.all([
    db.newsArticle.count({ where }),
    db.newsArticle.findMany({ where, orderBy: { publishedAt: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    db.newsArticle.count({ where: publishedNews() }),
  ]);
  const pages = Math.ceil(total / PER_PAGE);
  const href = (p: number) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    if (category) u.set("category", category);
    if (p > 1) u.set("page", String(p));
    const s = u.toString();
    return `/news${s ? "?" + s : ""}`;
  };

  return (
    <>
      <PageHeader
        variant="masthead"
        crumbs={[
          { href: "/", label: t.home },
          { href: "/news", label: t.news },
        ]}
        meta={
          <>
            <span>{lang === "ta" ? "சட்டத்துறை செய்தி மடல்" : "Bulletin of the Legal Wing"}</span>
            <span>{formatDate(new Date(), lang, { weekday: "long" })}</span>
            <span>{lang === "ta" ? "அறிவிப்புகள் · பத்திரிகைச் செய்திகள்" : "Announcements · Press releases"}</span>
          </>
        }
        title={t.news}
        alt={lang === "ta" ? "News & Updates" : "செய்திகள்"}
      />
      <section className="section section--white">
        <div className="wrap">
          {any === 0 ? (
            <EmptyState text={t.emptyNews} />
          ) : (
            <>
              <nav className="chips" aria-label={lang === "ta" ? "வகைகள்" : "Categories"}>
                <Link href="/news" className="chip" aria-current={!category ? "true" : undefined}>
                  {t.allCategories}
                </Link>
                {NEWS_CATEGORIES.map((c) => (
                  <Link key={c.key} href={`/news?category=${c.key}`} className="chip" aria-current={category === c.key ? "true" : undefined}>
                    {c[lang]}
                  </Link>
                ))}
              </nav>
              <form className="filters" role="search" action="/news">
                {category && <input type="hidden" name="category" value={category} />}
                <label className="field field--grow">
                  <span>{t.search}</span>
                  <input className="input search-input" type="search" name="q" defaultValue={q} maxLength={100} />
                </label>
                <button className="btn" type="submit">
                  {t.search}
                </button>
              </form>

              {featured && (
                <article className="news-home" style={{ marginBottom: "4rem" }} data-reveal>
                  {featured.coverImage ? (
                    <Link href={`/news/${featured.slug}`} className="news-top__media img-zoom" style={{ marginBottom: 0 }}>
                      <img src={featured.coverImage} alt={featured.coverAlt || ""} />
                    </Link>
                  ) : (
                    <span />
                  )}
                  <div style={{ alignSelf: "center" }}>
                    <p className="eyebrow">{t.featured}</p>
                    <p className="meta">
                      <span>{catLabel(NEWS_CATEGORIES, featured.category, lang)}</span>
                      <span>{formatDate(featured.publishedAt, lang)}</span>
                    </p>
                    <h2 className="news-top__title">
                      <Link href={`/news/${featured.slug}`}>{pick(lang, featured.title, featured.titleTa)}</Link>
                    </h2>
                    <p className="news-top__excerpt">{pick(lang, featured.excerpt, featured.excerptTa)}</p>
                    <Link href={`/news/${featured.slug}`} className="link-arrow">
                      {t.readMore} <Arrow />
                    </Link>
                  </div>
                </article>
              )}

              {items.length === 0 ? (
                <p className="lead-text">{t.noResults}</p>
              ) : (
                <div className="related-grid" style={{ gap: "3rem 2.5rem" }}>
                  {items.map((a, i) => (
                    <article key={a.id} className="related-item" data-reveal style={{ ["--d" as string]: i % 3 }}>
                      {a.coverImage && (
                        <Link href={`/news/${a.slug}`} className="img-zoom" style={{ aspectRatio: "3/2", marginBottom: "1.1rem" }} tabIndex={-1} aria-hidden="true">
                          <img src={a.coverImage} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </Link>
                      )}
                      <p className="meta">
                        <span>{catLabel(NEWS_CATEGORIES, a.category, lang)}</span>
                        <span>{formatDate(a.publishedAt, lang)}</span>
                      </p>
                      <h2 className="card-title" style={{ fontSize: "1.35rem", lineHeight: 1.3, marginBottom: "0.6rem" }}>
                        <Link href={`/news/${a.slug}`}>{pick(lang, a.title, a.titleTa)}</Link>
                      </h2>
                      <p style={{ color: "var(--grey)" }}>{pick(lang, a.excerpt, a.excerptTa)}</p>
                    </article>
                  ))}
                </div>
              )}
              <Pagination page={page} pages={pages} makeHref={href} lang={lang} labels={t} />
            </>
          )}
        </div>
      </section>
    </>
  );
}
