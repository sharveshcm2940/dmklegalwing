import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { formatDate } from "@/lib/format";
import { ACTIVITY_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { publishedActivity } from "@/lib/content";
import { Arrow, EmptyState, PageHeader, Pagination, SunRays } from "@/components/site/ui";

export const dynamic = "force-dynamic";
const PER_PAGE = 8;

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.activities, description: "Legal awareness programmes, conferences, advocate meetings and seminars of the DMK Legal Wing." };
}

type SP = Promise<{ q?: string; category?: string; from?: string; to?: string; page?: string }>;

export default async function ActivitiesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { lang, t } = await getDict();
  const q = (sp.q || "").trim().slice(0, 100);
  const category = ACTIVITY_CATEGORIES.some((c) => c.key === sp.category) ? sp.category! : "";
  const from = /^\d{4}-\d{2}-\d{2}$/.test(sp.from || "") ? sp.from! : "";
  const to = /^\d{4}-\d{2}-\d{2}$/.test(sp.to || "") ? sp.to! : "";
  const page = Math.max(1, Number(sp.page) || 1);

  const where: Prisma.ActivityWhereInput = { ...publishedActivity() };
  if (category) where.category = category;
  if (q) where.OR = [{ title: { contains: q } }, { titleTa: { contains: q } }, { summary: { contains: q } }, { location: { contains: q } }];
  if (from || to) where.date = { ...(from ? { gte: new Date(from) } : {}), ...(to ? { lte: new Date(to + "T23:59:59") } : {}) };

  const [total, items, any, byCat] = await Promise.all([
    db.activity.count({ where }),
    db.activity.findMany({ where, orderBy: { date: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    db.activity.count({ where: publishedActivity() }),
    db.activity.groupBy({ by: ["category"], where: publishedActivity(), _count: true }),
  ]);
  const pages = Math.ceil(total / PER_PAGE);

  const qs = (p: Record<string, string | number>) => {
    const u = new URLSearchParams();
    const all = { q, category, from, to, ...p };
    for (const [k, v] of Object.entries(all)) if (v && !(k === "page" && String(v) === "1")) u.set(k, String(v));
    const s = u.toString();
    return `/activities${s ? "?" + s : ""}`;
  };

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: t.home },
          { href: "/activities", label: t.activities },
        ]}
        eyebrow={lang === "ta" ? "நிகழ்ச்சிகள் · மாநாடுகள் · கூட்டங்கள்" : "Programmes · Conferences · Meetings"}
        title={t.activities}
        alt={lang === "ta" ? "Activities" : "செயல்பாடுகள்"}
        aside={
          <ol className="ph-index" aria-label={lang === "ta" ? "வகைகள்" : "Kinds of activity"}>
            {ACTIVITY_CATEGORIES.map((c) => {
              const n = byCat.find((x) => x.category === c.key)?._count ?? 0;
              return (
                <li key={c.key}>
                  <Link href={`/activities?category=${c.key}`} aria-current={category === c.key ? "true" : undefined}>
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
            ? "மாவட்டங்கள் தோறும் சட்டத்துறை நடத்தும் சட்ட விழிப்புணர்வு நிகழ்ச்சிகள், மாநாடுகள், கருத்தரங்குகள் மற்றும் கூட்டங்கள்."
            : "Legal awareness programmes, conferences, seminars and meetings held by the Legal Wing across the districts."
        }
      />
      <section className="section">
        <div className="wrap">
          {any === 0 ? (
            <EmptyState text={t.emptyActivities} />
          ) : (
            <>
              <form className="filters" role="search" action="/activities">
                <label className="field field--grow">
                  <span>{t.search}</span>
                  <input className="input search-input" type="search" name="q" defaultValue={q} maxLength={100} />
                </label>
                <label className="field">
                  <span>{lang === "ta" ? "வகை" : "Category"}</span>
                  <select className="select" name="category" defaultValue={category}>
                    <option value="">{t.allCategories}</option>
                    {ACTIVITY_CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c[lang]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>{t.fromDate}</span>
                  <input className="input" type="date" name="from" defaultValue={from} />
                </label>
                <label className="field">
                  <span>{t.toDate}</span>
                  <input className="input" type="date" name="to" defaultValue={to} />
                </label>
                <button className="btn btn--dark" type="submit">
                  {t.apply}
                </button>
                {(q || category || from || to) && (
                  <Link href="/activities" className="link-arrow">
                    {t.reset}
                  </Link>
                )}
              </form>

              {items.length === 0 ? (
                <p className="lead-text">{t.noResults}</p>
              ) : (
                <ol className="activity-list">
                  {items.map((a, i) => (
                    <li key={a.id} className="activity-row" data-reveal style={{ ["--d" as string]: i % 4 }}>
                      <time dateTime={a.date.toISOString()} className="date-list__date">
                        <span>{formatDate(a.date, lang, { day: "2-digit", month: undefined, year: undefined })}</span>
                        <span>{formatDate(a.date, lang, { day: undefined, month: "short", year: "numeric" })}</span>
                      </time>
                      <div>
                        <p className="meta">{catLabel(ACTIVITY_CATEGORIES, a.category, lang)}</p>
                        <h2 className="card-title">
                          <Link href={`/activities/${a.slug}`}>{pick(lang, a.title, a.titleTa)}</Link>
                        </h2>
                        <p>{pick(lang, a.summary, a.summaryTa)}</p>
                        {a.location && <p className="meta meta--place">{pick(lang, a.location, a.locationTa)}</p>}
                        <Link href={`/activities/${a.slug}`} className="link-arrow">
                          {t.readMore} <Arrow />
                        </Link>
                      </div>
                      <Link href={`/activities/${a.slug}`} className="activity-row__media img-zoom" tabIndex={-1} aria-hidden="true">
                        {a.coverImage ? <img src={a.coverImage} alt="" loading="lazy" /> : <SunRays className="placeholder-rays" />}
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
              <Pagination page={page} pages={pages} makeHref={(p) => qs({ page: p })} lang={lang} labels={t} />
            </>
          )}
        </div>
      </section>
    </>
  );
}
