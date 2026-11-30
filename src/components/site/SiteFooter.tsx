import Link from "next/link";
import { db } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { pick, type Dict, type Lang } from "@/lib/i18n";
import { SocialIcon, SunRays } from "./ui";

export default async function SiteFooter({ lang, t, nav }: { lang: Lang; t: Dict; nav: { href: string; label: string }[] }) {
  const s = await getSettings();
  const state = await db.leader.findMany({ where: { group: "STATE", active: true }, orderBy: { sortOrder: "asc" } });
  const socials = (Object.entries(s.social) as [keyof typeof s.social, string][]).filter(([, url]) => url);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <SunRays className="site-footer__rays" />
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <img src={s.site.logo} alt="" width={72} height={66} />
          <p className="site-footer__name">{s.site.nameEn}</p>
          <p className="site-footer__name-ta" lang="ta">
            {s.site.fullNameTa}
          </p>
          <p className="site-footer__blurb">{pick(lang, s.footer.blurbEn, s.footer.blurbTa)}</p>
        </div>

        <div>
          <h2 className="site-footer__h">{lang === "ta" ? "பக்கங்கள்" : "The site"}</h2>
          <ul className="site-footer__links">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__h">{t.stateLeadership}</h2>
          <ul className="site-footer__people">
            {state.map((l) => (
              <li key={l.id}>
                <span className="site-footer__person">{pick(lang, l.nameEn, l.nameTa)}</span>
                <span className="site-footer__role">{pick(lang, l.designationEn, l.designationTa)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__h">{t.contact}</h2>
          <address className="site-footer__address">
            {pick(lang, s.contact.addressEn, s.contact.addressTa) && (
              <p style={{ whiteSpace: "pre-line" }}>{pick(lang, s.contact.addressEn, s.contact.addressTa)}</p>
            )}
            {s.contact.phone && (
              <p>
                <a href={`tel:${s.contact.phone.replace(/[^\d+]/g, "")}`}>{s.contact.phone}</a>
              </p>
            )}
            {s.contact.email && (
              <p>
                <a href={`mailto:${s.contact.email}`}>{s.contact.email}</a>
              </p>
            )}
            <p>
              <Link href="/contact" className="link-underline">
                {lang === "ta" ? "செய்தி அனுப்புக" : "Send us a message"}
              </Link>
            </p>
          </address>
          {socials.length > 0 && (
            <ul className="site-footer__social">
              {socials.map(([k, url]) => (
                <li key={k}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={k}>
                    <SocialIcon name={k} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="wrap site-footer__base">
        <p>
          © {year} {pick(lang, s.footer.copyrightEn, s.footer.copyrightTa)}
          {" · "}
          <Link href="/privacy">{lang === "ta" ? "தனியுரிமை அறிவிப்பு" : "Privacy notice"}</Link>
        </p>
        <p lang="ta" className="site-footer__motto">
          திராவிட முன்னேற்றக் கழகம்
        </p>
      </div>
      <p className="site-footer__wordmark" lang="ta" aria-hidden="true">
        சட்டத்துறை
      </p>
    </footer>
  );
}
