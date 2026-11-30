import Link from "next/link";
import type { Lang } from "@/lib/i18n";

/**
 * Section headings come in several editorial treatments so that no two neighbouring
 * sections read alike:
 *  - index     numbered rule + title (default; directories, lists)
 *  - display   an oversized word in the other script anchors the section
 *  - masthead  centred between newspaper rules (news)
 *  - vertical  a rotated running label beside the title (dark feature sections)
 */
export function SectionHead({
  num,
  title,
  alt,
  lead,
  action,
  tone = "light",
  variant = "index",
  display,
}: {
  num?: string;
  title: string;
  alt?: string;
  lead?: string;
  action?: { href: string; label: string };
  tone?: "light" | "dark";
  variant?: "index" | "display" | "masthead" | "vertical";
  display?: { text: string; lang: string };
}) {
  const actionLink = action && (
    <Link href={action.href} className="link-arrow section-head__action">
      {action.label}
      <Arrow />
    </Link>
  );
  if (variant === "display") {
    return (
      <header className={`sh-display sh--${tone}`} data-reveal>
        <p className="sh-display__kicker">
          {num && <span>{num}</span>}
          {title}
        </p>
        {display && (
          <p className="sh-display__word" lang={display.lang} aria-hidden="true">
            {display.text}
          </p>
        )}
        <h2 className="sr-only">{title}</h2>
        {actionLink}
      </header>
    );
  }
  if (variant === "masthead") {
    return (
      <header className={`sh-masthead sh--${tone}`} data-reveal>
        <div className="sh-masthead__bar">
          <span>{num}</span>
          {actionLink}
        </div>
        <h2>{title}</h2>
        {alt && <p className="sh-masthead__alt">{alt}</p>}
      </header>
    );
  }
  if (variant === "vertical") {
    return (
      <header className={`sh-vertical sh--${tone}`} data-reveal>
        <p className="sh-vertical__label" aria-hidden="true">
          {num} — {alt || title}
        </p>
        <div>
          <h2>{title}</h2>
          {lead && <p className="section-head__lead">{lead}</p>}
        </div>
        {actionLink}
      </header>
    );
  }
  return (
    <header className={`section-head section-head--${tone}`} data-reveal>
      <div className="section-head__index">
        {num && <span className="section-head__num">{num}</span>}
        <span className="section-head__rule" aria-hidden="true" />
      </div>
      <div className="section-head__titles">
        <h2>{title}</h2>
        {alt && <p className="section-head__alt">{alt}</p>}
        {lead && <p className="section-head__lead">{lead}</p>}
      </div>
      {action && (
        <Link href={action.href} className="link-arrow section-head__action">
          {action.label}
          <Arrow />
        </Link>
      )}
    </header>
  );
}

/**
 * Inner-page opener. Each page picks a variant and, optionally, an `aside`
 * (photographs, a figure, an index) so that every page opens differently.
 */
export function PageHeader({
  eyebrow,
  title,
  alt,
  lead,
  crumbs,
  variant = "plain",
  aside,
  meta,
}: {
  eyebrow?: string;
  title: string;
  alt?: string;
  lead?: string;
  crumbs: { href: string; label: string }[];
  variant?: "plain" | "dark" | "red" | "masthead";
  aside?: React.ReactNode;
  meta?: React.ReactNode;
}) {
  const crumbsNav = (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.href}>
            {i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );

  if (variant === "masthead") {
    return (
      <section className="page-header page-header--masthead">
        <div className="wrap">
          {crumbsNav}
          <div className="ph-masthead">
            {meta && <div className="ph-masthead__meta">{meta}</div>}
            <h1 className="ph-masthead__title">{title}</h1>
            {alt && <p className="ph-masthead__alt">{alt}</p>}
            {lead && <p className="ph-masthead__lead">{lead}</p>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`page-header page-header--${variant}${aside ? " page-header--aside" : ""}`}>
      <div className="wrap">
        {crumbsNav}
        <div className="page-header__grid">
          <div className="page-header__main">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="page-header__title">{title}</h1>
            {alt && <p className="page-header__alt">{alt}</p>}
            {aside && lead && <p className="page-header__lead page-header__lead--below">{lead}</p>}
          </div>
          {aside ? <div className="page-header__aside">{aside}</div> : lead && <p className="page-header__lead">{lead}</p>}
        </div>
        {meta && <div className="page-header__meta">{meta}</div>}
      </div>
      {variant === "plain" && !aside && <SunRays className="page-header__rays" />}
      {(variant === "dark" || variant === "red") && <FlagRule />}
    </section>
  );
}

/** The party flag — black over red — used as a band between major sections. */
export function FlagRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flag-rule ${className}`} aria-hidden="true" data-reveal="">
      <span />
      <span />
    </div>
  );
}

/** A photograph with the house duotone treatment; full colour on hover. */
export function Duo({ src, alt, className = "", caption, fig }: { src: string; alt: string; className?: string; caption?: string; fig?: string }) {
  return (
    <figure className={`duo ${className}`}>
      <div className="duo__frame" data-reveal="clip">
        <img src={src} alt={alt} loading="lazy" />
      </div>
      {(caption || fig) && (
        <figcaption className="duo__cap">
          {fig && <span className="duo__fig">{fig}</span>}
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** The rising-sun motif from the party emblem, drawn as hairlines. */
export function SunRays({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 19 }, (_, i) => {
    const a = Math.PI - (i * Math.PI) / 18;
    return { x2: 300 + Math.cos(a) * 300, y2: 300 - Math.sin(a) * 300 };
  });
  return (
    <svg className={`sun-rays ${className}`} viewBox="0 0 600 300" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      {rays.map((r, i) => (
        <line key={i} x1="300" y1="300" x2={r.x2.toFixed(1)} y2={r.y2.toFixed(1)} />
      ))}
      <circle cx="300" cy="300" r="64" />
    </svg>
  );
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="empty-state">
      <SunRays className="empty-state__rays" />
      <p>{text}</p>
    </div>
  );
}

export function Pagination({
  page,
  pages,
  makeHref,
  lang,
  labels,
}: {
  page: number;
  pages: number;
  makeHref: (p: number) => string;
  lang: Lang;
  labels: { previous: string; next: string; page: string; of: string };
}) {
  if (pages <= 1) return null;
  return (
    <nav className="pagination" aria-label="Pagination" lang={lang}>
      {page > 1 ? (
        <Link href={makeHref(page - 1)} rel="prev" className="link-arrow link-arrow--back">
          <Arrow /> {labels.previous}
        </Link>
      ) : (
        <span />
      )}
      <ol>
        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
          <li key={p}>
            <Link href={makeHref(p)} aria-current={p === page ? "page" : undefined} aria-label={`${labels.page} ${p}`}>
              {p}
            </Link>
          </li>
        ))}
      </ol>
      {page < pages ? (
        <Link href={makeHref(page + 1)} rel="next" className="link-arrow">
          {labels.next} <Arrow />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export function DocIcon() {
  return (
    <svg className="doc-icon" width="28" height="34" viewBox="0 0 28 34" aria-hidden="true">
      <path d="M1 1h18l8 8v24H1z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M19 1v8h8" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 16h16M6 21h16M6 26h10" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function SocialIcon({ name }: { name: "facebook" | "x" | "instagram" | "youtube" | "whatsapp" | "link" }) {
  const paths: Record<string, string> = {
    facebook: "M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z",
    x: "M4 4l7.2 9.6L4.3 20h1.6l6-5.6 4.3 5.6H20l-7.5-10L19 4h-1.6l-5.6 5.2L8 4z",
    instagram:
      "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-2a1 1 0 100 2 1 1 0 000-2z",
    youtube: "M21 8.2a2.6 2.6 0 00-1.8-1.8C17.6 6 12 6 12 6s-5.6 0-7.2.4A2.6 2.6 0 003 8.2 27 27 0 002.6 12 27 27 0 003 15.8a2.6 2.6 0 001.8 1.8C6.4 18 12 18 12 18s5.6 0 7.2-.4a2.6 2.6 0 001.8-1.8 27 27 0 00.4-3.8 27 27 0 00-.4-3.8zM10 15V9l5 3z",
    whatsapp:
      "M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zm4.6 12.6c-.2.6-1.1 1.1-1.6 1.2-.4 0-.9.1-2.9-.7-2.4-1-4-3.4-4.1-3.6-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3 0 .1 0 .7-.2 1.3z",
    link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1",
  };
  const stroke = name === "link" || name === "instagram";
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={paths[name]}
        fill={stroke && name === "link" ? "none" : "currentColor"}
        stroke={name === "link" ? "currentColor" : "none"}
        strokeWidth={name === "link" ? 1.6 : 0}
        fillRule="evenodd"
      />
    </svg>
  );
}
