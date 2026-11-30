import Link from "next/link";
import { getDict, pick } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { homeData } from "@/lib/content";
import { formatDate, fileSize, titleCase } from "@/lib/format";
import { ACTIVITY_CATEGORIES, NEWS_CATEGORIES, RESOURCE_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { Arrow, DocIcon, FlagRule, SectionHead, SunRays } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { lang, t } = await getDict();
  const s = await getSettings();
  const d = await homeData();
  const other = lang === "ta" ? "en" : "ta";

  const lineage = d.portraits.filter((p) => p.kind === "LINEAGE");
  const wing = d.portraits.filter((p) => p.kind === "WING");
  const [lead, ...restActivities] = d.activities;
  const [topNews, ...moreNews] = d.news;

  // Section numbering follows only the sections that render.
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  const districtLetters = groupByLetter(d.organisers.map((o) => (lang === "ta" && o.districtTa) || titleCase(o.district)));

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <img
          src="/images/dmk-sun-logo.png"
          alt="DMK Rising Sun"
          className="hero__emblem"
          aria-hidden="true"
        />
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__kicker">{pick(lang, s.hero.kickerEn, s.hero.kickerTa)}</p>
            <h1 className="hero__title">{pick(lang, s.hero.headlineEn, s.hero.headlineTa)}</h1>
            <p className="hero__title-alt" lang={other}>
              {other === "ta" ? s.hero.headlineTa : s.hero.headlineEn}
            </p>
            <span className="hero__rule" aria-hidden="true" />
            <p className="hero__intro">{pick(lang, s.hero.introEn, s.hero.introTa)}</p>
            <div className="hero__actions">
              <Link href={s.hero.primaryHref || "/about"} className="btn btn--dark">
                {pick(lang, s.hero.primaryLabelEn, s.hero.primaryLabelTa)}
                <Arrow />
              </Link>
              <Link href={s.hero.secondaryHref || "/activities"} className="link-arrow">
                {pick(lang, s.hero.secondaryLabelEn, s.hero.secondaryLabelTa)}
                <Arrow />
              </Link>
            </div>
            <dl className="hero__facts">
              <div>
                <dt data-count={d.organisers.length}>{d.organisers.length}</dt>
                <dd>{t.districtsCovered}</dd>
              </div>
              <div>
                <dt data-count={d.leaderCount}>{d.leaderCount}</dt>
                <dd>{t.officeBearers}</dd>
              </div>
              <div>
                <dt lang="ta">தமிழ்நாடு</dt>
                <dd>{lang === "ta" ? "புதுச்சேரி · காரைக்கால்" : "Puducherry · Karaikal"}</dd>
              </div>
            </dl>
          </div>

          {lineage.length > 0 && (
            <figure className="lineage" aria-label={t.lineage}>
              <div className="lineage__plates" data-parallax="0.05">
                {lineage.map((p, i) => (
                  <div key={p.id} className={`plate plate--${i === 0 ? "lead" : "minor"}`} style={{ ["--d" as string]: i }}>
                    <div className="plate__frame">
                      <img src={p.photo} alt={pick(lang, p.nameEn, p.nameTa)} loading={i === 0 ? "eager" : "lazy"} />
                    </div>
                    <figcaption className="plate__caption">
                      <span className="plate__name">{pick(lang, p.nameEn, p.nameTa)}</span>
                      {p.years && <span className="plate__years">{p.years}</span>}
                    </figcaption>
                  </div>
                ))}
              </div>
              <p className="lineage__label">
                <span>{t.lineage}</span>
              </p>
            </figure>
          )}
        </div>
      </section>

      {/* ---------------- Purpose band ---------------- */}
      <section className="purpose" aria-label={lang === "ta" ? "நோக்கம்" : "Purpose"}>
        <FlagRule />
        <div className="wrap purpose__inner" data-reveal>
          <span className="purpose__mark" aria-hidden="true">
            “
          </span>
          <blockquote>
            <p className="purpose__quote">{pick(lang, s.about.purposeEn, s.about.purposeTa)}</p>
            <p className="purpose__alt" lang={other}>
              {other === "ta" ? s.about.purposeTa : s.about.purposeEn}
            </p>
          </blockquote>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section className="section section--white">
        <div className="wrap">
          <SectionHead
            variant="display"
            num={num()}
            title={lang === "ta" ? "சட்டத்துறை பற்றி" : "About the Legal Wing"}
            display={lang === "ta" ? { text: "The Legal Wing", lang: "en" } : { text: "சட்டத்துறை", lang: "ta" }}
            action={{ href: "/about", label: lang === "ta" ? "மேலும் அறிக" : "Read more" }}
          />
          <div className="about-split">
            <p className="lead-text about-split__lead" data-reveal>
              {pick(lang, s.about.overviewEn, s.about.overviewTa)}
            </p>
            <dl className="ruled-list" data-reveal style={{ ["--d" as string]: 1 }}>
              {[
                [lang === "ta" ? "அடையாளம்" : "Identity", pick(lang, s.about.identityEn, s.about.identityTa)],
                [lang === "ta" ? "செயல்பாடுகள்" : "Activities", pick(lang, s.about.activitiesEn, s.about.activitiesTa)],
                [lang === "ta" ? "பொறுப்புகள்" : "Responsibilities", pick(lang, s.about.responsibilitiesEn, s.about.responsibilitiesTa)],
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------------- Leadership ---------------- */}
      {wing.length > 0 && (
        <section className="section section--dark leaders-home">
          <div className="wrap">
            <SectionHead
              tone="dark"
              variant="vertical"
              num={num()}
              title={t.wingLeaders}
              alt={lang === "ta" ? "Leadership" : "தலைமை"}
              action={{ href: "/leadership", label: lang === "ta" ? "அனைத்து நிர்வாகிகள்" : "All office-bearers" }}
            />
            <div className="leaders-home__grid">
              {wing.map((p, i) => (
                <figure key={p.id} className="leader-feature duo" data-reveal style={{ ["--d" as string]: i }}>
                  <div className="duo__frame" data-reveal="clip" style={{ ["--d" as string]: i * 2 }}>
                    <img src={p.photo} alt={pick(lang, p.nameEn, p.nameTa)} loading="lazy" />
                  </div>
                  <figcaption>
                    <span className="leader-feature__no" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <p className="leader-feature__role">{pick(lang, p.captionEn, p.captionTa)}</p>
                    <p className="leader-feature__name">{pick(lang, p.nameEn, p.nameTa)}</p>
                    <p className="leader-feature__alt" lang={other}>
                      {other === "ta" ? p.nameTa : p.nameEn}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Activities ---------------- */}
      {lead && (
        <section className="section">
          <div className="wrap">
            <SectionHead num={num()} title={t.activities} alt={lang === "ta" ? "Latest activities" : "சமீபத்திய செயல்பாடுகள்"} action={{ href: "/activities", label: t.viewAll }} />
            <div className={`act-home${restActivities.length ? "" : " act-home--single"}`}>
              <article className="act-lead" data-reveal>
                <Link href={`/activities/${lead.slug}`} className="act-lead__media img-zoom" data-reveal="clip">
                  {lead.coverImage ? <img src={lead.coverImage} alt={lead.coverAlt || ""} loading="lazy" /> : <SunRays className="placeholder-rays" />}
                </Link>
                <div className="act-lead__body">
                  <p className="meta">
                    <span>{catLabel(ACTIVITY_CATEGORIES, lead.category, lang)}</span>
                    <span>{formatDate(lead.date, lang)}</span>
                  </p>
                  <h3>
                    <Link href={`/activities/${lead.slug}`}>{pick(lang, lead.title, lead.titleTa)}</Link>
                  </h3>
                  <p>{pick(lang, lead.summary, lead.summaryTa)}</p>
                  {lead.location && <p className="meta meta--place">{pick(lang, lead.location, lead.locationTa)}</p>}
                  <Link href={`/activities/${lead.slug}`} className="link-arrow">
                    {t.readMore} <Arrow />
                  </Link>
                </div>
              </article>
              {restActivities.length > 0 && (
                <ol className="date-list" data-reveal style={{ ["--d" as string]: 1 }}>
                  {restActivities.map((a) => (
                    <li key={a.id}>
                      <time dateTime={a.date.toISOString()} className="date-list__date">
                        <span>{formatDate(a.date, lang, { day: "2-digit", month: undefined, year: undefined })}</span>
                        <span>{formatDate(a.date, lang, { day: undefined, month: "short", year: "numeric" })}</span>
                      </time>
                      <div>
                        <p className="meta">{catLabel(ACTIVITY_CATEGORIES, a.category, lang)}</p>
                        <h3>
                          <Link href={`/activities/${a.slug}`}>{pick(lang, a.title, a.titleTa)}</Link>
                        </h3>
                        {a.location && <p className="meta meta--place">{pick(lang, a.location, a.locationTa)}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- News ---------------- */}
      {topNews && (
        <section className="section section--white">
          <div className="wrap">
            <SectionHead
              variant="masthead"
              num={num()}
              title={t.news}
              alt={lang === "ta" ? "News & announcements" : "செய்திகள் & அறிவிப்புகள்"}
              action={{ href: "/news", label: t.viewAll }}
            />
            <div className={`news-home${moreNews.length ? "" : " news-home--single"}${topNews.coverImage ? "" : " news-home--noimg"}`}>
              <article className="news-top" data-reveal>
                {topNews.coverImage && (
                  <Link href={`/news/${topNews.slug}`} className="news-top__media img-zoom" data-reveal="clip">
                    <img src={topNews.coverImage} alt={topNews.coverAlt || ""} loading="lazy" />
                  </Link>
                )}
                <div className="news-top__body">
                  <p className="meta">
                    <span>{catLabel(NEWS_CATEGORIES, topNews.category, lang)}</span>
                    <span>{formatDate(topNews.publishedAt, lang)}</span>
                  </p>
                  <h3 className="news-top__title">
                    <Link href={`/news/${topNews.slug}`}>{pick(lang, topNews.title, topNews.titleTa)}</Link>
                  </h3>
                  <p className="news-top__excerpt">{pick(lang, topNews.excerpt, topNews.excerptTa)}</p>
                  <Link href={`/news/${topNews.slug}`} className="link-arrow">
                    {t.readMore} <Arrow />
                  </Link>
                </div>
              </article>
              {moreNews.length > 0 && (
                <ul className="headline-list" data-reveal style={{ ["--d" as string]: 1 }}>
                  {moreNews.map((a) => (
                    <li key={a.id}>
                      <p className="meta">
                        <span>{formatDate(a.publishedAt, lang)}</span>
                      </p>
                      <h3>
                        <Link href={`/news/${a.slug}`}>{pick(lang, a.title, a.titleTa)}</Link>
                      </h3>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Resources ---------------- */}
      {d.resources.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead num={num()} title={t.resources} alt={lang === "ta" ? "Legal resources" : "சட்ட ஆவணங்கள்"} action={{ href: "/resources", label: t.viewAll }} />
            <ul className="doc-list" data-reveal>
              {d.resources.map((r) => (
                <li key={r.id} className="doc-row">
                  <DocIcon />
                  <div className="doc-row__main">
                    <p className="meta">{catLabel(RESOURCE_CATEGORIES, r.category, lang)}</p>
                    <h3>{pick(lang, r.title, r.titleTa)}</h3>
                  </div>
                  <p className="doc-row__date">{formatDate(r.publishedOn, lang)}</p>
                  <p className="doc-row__size">PDF · {fileSize(r.fileSize)}</p>
                  <a href={`${r.fileUrl}?download=1`} className="btn btn--outline btn--sm" download>
                    {t.download}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------------- Gallery ---------------- */}
      {d.photos.length > 0 && (
        <section className="section section--dark">
          <div className="wrap">
            <SectionHead
              tone="dark"
              variant="vertical"
              num={num()}
              title={t.gallery}
              alt={lang === "ta" ? "Photographs" : "புகைப்படங்கள்"}
              action={{ href: "/gallery", label: t.viewAll }}
            />
            <div className={`gallery-preview gallery-preview--n${d.photos.length}`} data-stagger="clip">
              {d.photos.map((p, i) => (
                <Link key={p.id} href={`/gallery/${p.album.slug}`} className={`gallery-preview__item img-zoom gp-${i}`}>
                  <img src={p.url} alt={pick(lang, p.caption, p.captionTa) || pick(lang, p.album.title, p.album.titleTa)} loading="lazy" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- District organisers ---------------- */}
      <section className="section section--white organisers-home">
        <div className="wrap">
          <SectionHead num={num()} title={t.organisers} alt={lang === "ta" ? "District organisers" : "மாவட்ட அமைப்பாளர்கள்"} />
          <div className="organisers-home__grid">
            <div className="organisers-home__figure" data-reveal>
              <p className="big-number" data-count={d.organisers.length}>
                {d.organisers.length}
              </p>
              <p className="organisers-home__caption">
                {lang === "ta"
                  ? "தமிழ்நாடு, புதுச்சேரி, காரைக்கால் முழுவதும் மாவட்ட அமைப்பாளர்கள்"
                  : "district organisers across Tamil Nadu, Puducherry and Karaikal"}
              </p>
              <Link href="/district-organisers" className="btn btn--red">
                {t.exploreDirectory}
                <Arrow />
              </Link>
            </div>
            <div className="district-index" data-reveal style={{ ["--d" as string]: 1 }}>
              {districtLetters.map(([letter, names]) => (
                <div key={letter} className="district-index__group">
                  <span className="district-index__letter">{letter}</span>
                  <ul>
                    {names.map((name, i) => (
                      <li key={name + i}>
                        <Link href={`/district-organisers?q=${encodeURIComponent(name)}`}>{name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section className="contact-band">
        <div className="wrap contact-band__inner" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">{t.contact}</p>
            <h2>{lang === "ta" ? "சட்டத்துறை அலுவலகத்தைத் தொடர்பு கொள்ள" : "Write to the Legal Wing office"}</h2>
            <p className="contact-band__ta" lang={other}>
              {other === "ta" ? "சட்டத்துறை அலுவலகத்தைத் தொடர்பு கொள்ள" : "Write to the Legal Wing office"}
            </p>
          </div>
          <Link href="/contact" className="btn btn--light">
            {lang === "ta" ? "தொடர்பு படிவம்" : "Contact form"}
            <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}

function groupByLetter(names: string[]) {
  const map = new Map<string, string[]>();
  for (const name of [...new Set(names)].sort((a, b) => a.localeCompare(b))) {
    const l = name.charAt(0).toUpperCase();
    map.set(l, [...(map.get(l) ?? []), name]);
  }
  return [...map.entries()];
}
