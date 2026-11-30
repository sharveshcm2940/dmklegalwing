import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { fileSize, formatDate } from "@/lib/format";
import { RESOURCE_CATEGORIES } from "@/lib/taxonomy";
import { publishedResource } from "@/lib/content";
import { DocIcon, EmptyState, PageHeader, Pagination } from "@/components/site/ui";

export const dynamic = "force-dynamic";
const PER_PAGE = 15;

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.resources, description: "Legal documents, government notifications, circulars and publications from the DMK Legal Wing." };
}

type SP = Promise<{ q?: string; category?: string; page?: string }>;

export default async function ResourcesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const q = (sp.q || "").trim().slice(0, 100);
  const category = RESOURCE_CATEGORIES.some((c) => c.key === sp.category) ? sp.category! : "";
  const page = Math.max(1, Number(sp.page) || 1);

  const where: Prisma.ResourceWhereInput = { ...publishedResource() };
  if (category) where.category = category;
  if (q) where.OR = [{ title: { contains: q } }, { titleTa: { contains: q } }, { description: { contains: q } }];

  const [total, items, counts] = await Promise.all([
    db.resource.count({ where }),
    db.resource.findMany({ where, orderBy: { publishedOn: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    db.resource.groupBy({ by: ["category"], where: publishedResource(), _count: true }),
  ]);
  const any = counts.reduce((n, c) => n + c._count, 0);
  const pages = Math.ceil(total / PER_PAGE);
  const href = (p: number, cat = category) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    if (cat) u.set("category", cat);
    if (p > 1) u.set("page", String(p));
    const s = u.toString();
    return `/resources${s ? "?" + s : ""}`;
  };

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: t.home },
          { href: "/resources", label: t.resources },
        ]}
        eyebrow={lang === "ta" ? "ஆவண நூலகம்" : "Document library"}
        title={t.resources}
        alt={lang === "ta" ? "Resources" : "சட்ட ஆவணங்கள்"}
        aside={
          <ol className="ph-index" aria-label={lang === "ta" ? "வகைகள்" : "Catalogue"}>
            {RESOURCE_CATEGORIES.map((c) => {
              const n = counts.find((x) => x.category === c.key)?._count ?? 0;
              return (
                <li key={c.key}>
                  <Link href={href(1, c.key)} aria-current={category === c.key ? "true" : undefined}>
                    {c[lang]}
                  </Link>
                  <small>{n > 0 ? n : ""}</small>
                </li>
              );
            })}
          </ol>
        }
        lead={
          lang === "ta"
            ? "சட்ட ஆவணங்கள், அரசு அறிவிக்கைகள், சுற்றறிக்கைகள், வெளியீடுகள் — PDF வடிவில் பதிவிறக்கம் செய்யலாம்."
            : "Legal documents, government notifications, circulars and publications, available to read and download as PDF."
        }
      />
      <section className="section">
        <div className="wrap">
          {any === 0 ? (
            <EmptyState text={t.emptyResources} />
          ) : (
            <>
              <form className="filters" role="search" action="/resources">
                {category && <input type="hidden" name="category" value={category} />}
                <label className="field field--grow">
                  <span>{t.search}</span>
                  <input className="input search-input" type="search" name="q" defaultValue={q} maxLength={100} />
                </label>
                <button className="btn" type="submit">
                  {t.search}
                </button>
                {(q || category) && (
                  <Link href="/resources" className="link-arrow">
                    {t.allCategories} ({any})
                  </Link>
                )}
              </form>
              {items.length === 0 ? (
                <p className="lead-text">{t.noResults}</p>
              ) : (
                <ul className="doc-list" data-reveal="">
                  {items.map((r) => (
                    <li key={r.id} className="doc-row">
                      <DocIcon />
                      <div className="doc-row__main">
                        <p className="meta">{RESOURCE_CATEGORIES.find((c) => c.key === r.category)?.[lang]}</p>
                        <h2 style={{ fontSize: "1.15rem", lineHeight: 1.35 }}>
                          <a href={r.fileUrl} target="_blank" rel="noopener" style={{ textDecoration: "none" }}>
                            {pick(lang, r.title, r.titleTa)}
                          </a>
                        </h2>
                        {pick(lang, r.description, r.descriptionTa) && <p className="doc-row__desc">{pick(lang, r.description, r.descriptionTa)}</p>}
                      </div>
                      <p className="doc-row__date">{formatDate(r.publishedOn, lang)}</p>
                      <p className="doc-row__size">PDF · {fileSize(r.fileSize)}</p>
                      <a href={`${r.fileUrl}?download=1`} className="btn btn--outline btn--sm" download={r.fileName}>
                        {t.download}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <Pagination page={page} pages={pages} makeHref={(p) => href(p)} lang={lang} labels={t} />
            </>
          )}
        </div>
      </section>
    </>
  );
}
