import { dictionaries, getDict, pick } from "@/lib/i18n";
import { formatDate } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import AnnouncementBar from "@/components/site/AnnouncementBar";
import RevealObserver from "@/components/site/RevealObserver";
import NavProgress from "@/components/site/NavProgress";
import { Suspense } from "react";
import "./site.css";
import "./editorial.css";
import "./about.css";
import "./motion.css";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getDict();
  const s = await getSettings();
  const other = dictionaries[lang === "ta" ? "en" : "ta"];
  const navAlt = [other.home, other.about, other.leadership, other.activities, other.news, other.resources, other.gallery, other.organisers, other.contact];
  const now = new Date();
  const dateline = {
    day: new Intl.DateTimeFormat(lang === "ta" ? "ta-IN" : "en-IN", { weekday: "long", timeZone: "Asia/Kolkata" }).format(now),
    date: formatDate(now, lang),
    place: lang === "ta" ? "சென்னை" : "Chennai",
  };
  const nav = [
    { href: "/", label: t.home },
    { href: "/about", label: t.about },
    { href: "/leadership", label: t.leadership },
    { href: "/activities", label: t.activities },
    { href: "/news", label: t.news },
    { href: "/resources", label: t.resources },
    { href: "/gallery", label: t.gallery },
    { href: "/district-organisers", label: t.organisers },
    { href: "/contact", label: t.contact },
  ];
  const announcements = s.announcement.enabled
    ? s.announcement.items
        .map((i) => ({ text: pick(lang, i.textEn, i.textTa), href: i.href }))
        .filter((i) => i.text)
    : [];

  return (
    <div className="site">
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <AnnouncementBar items={announcements} dismissLabel={t.dismiss} label={lang === "ta" ? "அறிவிப்பு" : "Notice"} />
      <SiteHeader
        nav={nav}
        navAlt={navAlt}
        dateline={dateline}
        lang={lang}
        tamilEnabled={s.site.tamilEnabled}
        logo={s.site.logo}
        nameEn={s.site.nameEn}
        nameTa={s.site.nameTa}
        labels={{ menu: t.menu, close: t.close, contact: t.contact, home: t.home }}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter lang={lang} t={t} nav={nav} />
      <RevealObserver />
      <Suspense fallback={null}>
        <NavProgress />
      </Suspense>
    </div>
  );
}
