import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { ACTIVITY_CATEGORIES } from "@/lib/taxonomy";
import { MILESTONES } from "@/lib/timeline";
import { Arrow, FlagRule, PageHeader } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.about, description: "About the Legal Wing of the Dravida Munnetra Kazhagam — purpose, history, organisation and responsibilities." };
}

export default async function AboutPage() {
  const { lang, t } = await getDict();
  const s = await getSettings();
  const a = s.about;
  const ta = lang === "ta";
  const other = ta ? "en" : "ta";

  const [counts, organiserCount, portraits, logo] = await Promise.all([
    db.leader.groupBy({ by: ["group"], where: { active: true }, _count: true }),
    db.organiser.count(),
    db.portrait.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    Promise.resolve(s.site.logo),
  ]);
  const c = (g: string) => counts.find((x) => x.group === g)?._count ?? 0;
  const lineage = portraits.filter((p) => p.kind === "LINEAGE");
  const [founderA, founderB] = lineage;
  const byName = (n?: string) => portraits.find((p) => p.nameEn === n);

  const objectives = pick(lang, a.objectivesEn, a.objectivesTa)
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

  const numbers = [
    { n: c("STATE"), label: ta ? "மாநிலத் தலைமை" : "State leadership", sub: ta ? "தலைவர் · செயலாளர்" : "President · Secretary", href: "/leadership#state" },
    { n: c("JOINT_SECRETARY"), label: t.jointSecretaries, href: "/leadership#joint" },
    { n: c("DEPUTY_SECRETARY"), label: t.deputySecretaries, href: "/leadership#deputy" },
    { n: c("HQ_ADVOCATE"), label: t.hqAdvocates, href: "/leadership#hq" },
    { n: organiserCount, label: t.organisers, sub: ta ? "தமிழ்நாடு · புதுச்சேரி · காரைக்கால்" : "Tamil Nadu · Puducherry · Karaikal", href: "/district-organisers" },
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: t.home },
          { href: "/about", label: t.about },
        ]}
        eyebrow={pick(lang, s.site.fullNameEn, s.site.fullNameTa)}
        title={t.about}
        alt={ta ? "About us" : "எங்களைப் பற்றி"}
        lead={pick(lang, a.purposeEn, a.purposeTa)}
        aside={
          founderA && founderB ? (
            <div className="ph-stack">
              <div className="plate ph-stack__a" style={{ ["--d" as string]: 0 }}>
                <div className="plate__frame">
                  <img src={founderA.photo} alt={pick(lang, founderA.nameEn, founderA.nameTa)} />
                </div>
              </div>
              <div className="plate ph-stack__b" style={{ ["--d" as string]: 1 }}>
                <div className="plate__frame">
                  <img src={founderB.photo} alt={pick(lang, founderB.nameEn, founderB.nameTa)} />
                </div>
              </div>
              <p className="ph-stack__cap">
                {pick(lang, founderA.nameEn, founderA.nameTa)} {founderA.years && `(${founderA.years})`} · {pick(lang, founderB.nameEn, founderB.nameTa)}{" "}
                {founderB.years && `(${founderB.years})`}
              </p>
            </div>
          ) : undefined
        }
      />

      {/* I — Who we are */}
      <section className="ab-intro">
        <div className="wrap ab-intro__grid">
          <p className="ab-chapter" data-reveal>
            <span>I</span>
            {ta ? "நாங்கள் யார்" : "Who we are"}
          </p>
          <div className="ab-intro__text" data-reveal style={{ ["--d" as string]: 1 }}>
            <p className="ab-intro__lead">{pick(lang, a.overviewEn, a.overviewTa)}</p>
            {pick(lang, a.identityEn, a.identityTa) && <p className="ab-intro__body">{pick(lang, a.identityEn, a.identityTa)}</p>}
          </div>
          <blockquote className="ab-quote" data-reveal="left" style={{ ["--d" as string]: 2 }}>
            <span className="ab-quote__mark" aria-hidden="true">
              “
            </span>
            <p>{pick(lang, a.purposeEn, a.purposeTa)}</p>
            <footer lang={other}>{other === "ta" ? a.purposeTa : a.purposeEn}</footer>
          </blockquote>
        </div>
      </section>

      {/* II — The Wing in numbers */}
      <section className="ab-numbers">
        <FlagRule />
        <div className="wrap">
          <p className="ab-chapter ab-chapter--light" data-reveal>
            <span>II</span>
            {ta ? "எண்களில் சட்டத்துறை" : "The Wing in numbers"}
          </p>
          <ol className="ab-numbers__row" data-stagger="">
            {numbers.map((x) => (
              <li key={x.label}>
                <Link href={x.href}>
                  <b data-count={x.n} data-pad="2">
                    {String(x.n).padStart(2, "0")}
                  </b>
                  <span className="ab-numbers__label">{x.label}</span>
                  {x.sub && <span className="ab-numbers__sub">{x.sub}</span>}
                </Link>
              </li>
            ))}
          </ol>
          <p className="ab-numbers__note" data-reveal>
            {ta
              ? "மாநிலத் தலைமையிலிருந்து மாவட்ட அமைப்புகள் வரை — ஒவ்வொரு எண்ணும் ஒரு பொறுப்பு."
              : "From the state leadership to the district units — every number is a responsibility held."}
          </p>
        </div>
      </section>

      {/* III — Lineage timeline */}
      <section className="ab-timeline">
        <div className="wrap">
          <div className="ab-timeline__head">
            <p className="ab-chapter" data-reveal>
              <span>III</span>
              {ta ? "இயக்கத்தின் வரலாறு" : "A movement's history"}
            </p>
            <h2 data-reveal style={{ ["--d" as string]: 1 }}>
              {ta ? "சுயமரியாதையிலிருந்து சட்டத்துறை வரை" : "From self-respect to the rule of law"}
            </h2>
            {pick(lang, a.historyEn, a.historyTa) && (
              <p className="ab-timeline__intro" data-reveal style={{ ["--d" as string]: 2 }}>
                {pick(lang, a.historyEn, a.historyTa)}
              </p>
            )}
          </div>
          <ol className="tl">
            <li className="tl__line" aria-hidden="true" data-reveal="line" />
            {MILESTONES.map((m, i) => {
              const p = byName(m.portrait);
              return (
                <li key={m.year} className="tl__item" data-reveal style={{ ["--d" as string]: i }}>
                  <span className="tl__dot" aria-hidden="true" />
                  <p className="tl__year">{m.year}</p>
                  {p ? (
                    <div className="tl__photo" data-reveal="clip" style={{ ["--d" as string]: i + 1 }}>
                      <img src={p.photo} alt={pick(lang, p.nameEn, p.nameTa)} loading="lazy" />
                    </div>
                  ) : (
                    <div className="tl__photo tl__photo--mark" aria-hidden="true">
                      <img src={logo} alt="" />
                    </div>
                  )}
                  <h3>{ta ? m.titleTa : m.titleEn}</h3>
                  <p>{ta ? m.textTa : m.textEn}</p>
                </li>
              );
            })}
            <li className="tl__item tl__item--now" data-reveal style={{ ["--d" as string]: MILESTONES.length }}>
              <span className="tl__dot" aria-hidden="true" />
              <p className="tl__year">{ta ? "இன்று" : "Today"}</p>
              <div className="tl__photo tl__photo--mark" aria-hidden="true">
                <img src={logo} alt="" />
              </div>
              <h3>{ta ? "சட்டத்துறை" : "The Legal Wing"}</h3>
              <p>
                {ta
                  ? `${c("STATE") + c("JOINT_SECRETARY") + c("DEPUTY_SECRETARY") + c("HQ_ADVOCATE")} மாநில நிர்வாகிகள், ${organiserCount} மாவட்ட அமைப்புகள்.`
                  : `${c("STATE") + c("JOINT_SECRETARY") + c("DEPUTY_SECRETARY") + c("HQ_ADVOCATE")} state office-bearers and ${organiserCount} district units.`}
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* IV — Objectives */}
      {objectives.length > 0 && (
        <section className="ab-objectives">
          <div className="wrap ab-objectives__grid">
            <div className="ab-objectives__head">
              <p className="ab-chapter" data-reveal>
                <span>IV</span>
                {ta ? "நோக்கங்கள்" : "Objectives"}
              </p>
              <h2 data-reveal style={{ ["--d" as string]: 1 }}>
                {ta ? "நாங்கள் எதற்காக நிற்கிறோம்" : "What we stand for"}
              </h2>
            </div>
            <ol className="ab-objectives__list" data-stagger="">
              {objectives.map((o, i) => (
                <li key={o}>
                  <span className="ab-objectives__n">{String(i + 1).padStart(2, "0")}</span>
                  <p>{o}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* V — Work */}
      <section className="ab-work">
        <div className="wrap">
          <p className="ab-chapter" data-reveal>
            <span>V</span>
            {ta ? "பணிகள்" : "The work"}
          </p>
          <div className="ab-work__grid">
            <div data-reveal>
              <h2>{t.activities}</h2>
              <p className="ab-work__lead">{pick(lang, a.activitiesEn, a.activitiesTa)}</p>
              <ul className="ab-work__tags">
                {ACTIVITY_CATEGORIES.filter((c) => c.key !== "other").map((cat) => (
                  <li key={cat.key}>
                    <Link href={`/activities?category=${cat.key}`}>
                      {cat[lang]} <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal style={{ ["--d" as string]: 1 }}>
              <h2>{ta ? "பொறுப்புகள்" : "Responsibilities"}</h2>
              <p className="ab-work__lead">{pick(lang, a.responsibilitiesEn, a.responsibilitiesTa)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* VI — Legal awareness */}
      {pick(lang, a.awarenessEn, a.awarenessTa) && (
        <section className="ab-cta">
          <div className="wrap ab-cta__grid">
            <div data-reveal>
              <p className="ab-chapter ab-chapter--light">
                <span>VI</span>
                {ta ? "சட்ட விழிப்புணர்வு" : "Legal awareness"}
              </p>
              <p className="ab-cta__text">{pick(lang, a.awarenessEn, a.awarenessTa)}</p>
            </div>
            <div className="ab-cta__actions" data-reveal style={{ ["--d" as string]: 1 }}>
              <Link href="/activities" className="btn btn--light">
                {t.activities} <Arrow />
              </Link>
              <Link href="/district-organisers" className="link-arrow ab-cta__link">
                {ta ? "உங்கள் மாவட்ட அமைப்பாளர்" : "Find your district organiser"} <Arrow />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
