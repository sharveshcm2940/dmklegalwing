"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { setLanguage } from "@/app/actions/public";

type NavItem = { href: string; label: string };

export default function SiteHeader({
  nav,
  navAlt,
  dateline,
  lang,
  tamilEnabled,
  logo,
  nameEn,
  nameTa,
  labels,
}: {
  nav: NavItem[];
  navAlt: string[];
  dateline: { day: string; date: string; place: string };
  lang: "en" | "ta";
  tamilEnabled: boolean;
  logo: string;
  nameEn: string;
  nameTa: string;
  labels: { menu: string; close: string; contact: string; home: string };
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const langSwitch = tamilEnabled ? (
    <form action={setLanguage} className="lang-switch" aria-label="Language">
      <input type="hidden" name="back" value={pathname} />
      <button type="submit" name="lang" value="ta" aria-pressed={lang === "ta"} lang="ta">
        தமிழ்
      </button>
      <span aria-hidden="true">/</span>
      <button type="submit" name="lang" value="en" aria-pressed={lang === "en"} lang="en">
        English
      </button>
    </form>
  ) : null;

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-header__bar wrap">
        <Link href="/" className="brand" aria-label={`${nameEn} — ${labels.home}`}>
          <img src={logo} alt="" width={56} height={52} className="brand__mark" />
          <span className="brand__text">
            <span className="brand__name">{nameEn}</span>
            <span className="brand__name-ta" lang="ta">
              {nameTa}
            </span>
          </span>
        </Link>
        <p className="site-header__dateline">
          <strong>{dateline.day}</strong>
          <span>
            {dateline.place} · {dateline.date}
          </span>
        </p>
        <div className="site-header__tools">
          {langSwitch}
          <Link href="/contact" className="btn btn--outline btn--sm site-header__contact">
            {labels.contact}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-toggle__lines" aria-hidden="true" />
            <span className="menu-toggle__label">{open ? labels.close : labels.menu}</span>
          </button>
        </div>
      </div>
      <nav className="site-nav" aria-label="Primary">
        <ul className="wrap">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="site-nav__link" aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div id="mobile-nav" className={`mobile-nav${open ? " is-open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ol>
            {nav.map((n, i) => (
              <li key={n.href} style={{ ["--i" as string]: i }}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                  <span className="mobile-nav__num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    {n.label}
                    <span className="mobile-nav__alt" lang={lang === "ta" ? "en" : "ta"}>
                      {navAlt[i]}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-nav__foot">{langSwitch}</div>
      </div>
    </header>
  );
}
