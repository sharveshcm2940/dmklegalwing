import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { formToken } from "@/app/actions/public";
import { PageHeader, SocialIcon } from "@/components/site/ui";
import ContactForm from "@/components/site/ContactForm";
import Tel from "@/components/site/Tel";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.contact, description: "Contact the office of the DMK Legal Wing." };
}

export default async function ContactPage() {
  const { lang, t } = await getDict();
  const ta = lang === "ta";
  const s = await getSettings();
  const state = await db.leader.findMany({ where: { group: "STATE", active: true }, orderBy: { sortOrder: "asc" } });
  const token = await formToken();
  const address = pick(lang, s.contact.addressEn, s.contact.addressTa);
  const hours = pick(lang, s.contact.hoursEn, s.contact.hoursTa);
  const socials = (Object.entries(s.social) as [keyof typeof s.social, string][]).filter(([, u]) => u);
  // Only embed a map when an administrator has supplied a verified Google Maps embed URL.
  const mapUrl = /^https:\/\/(www\.)?google\.com\/maps\/embed\?/.test(s.contact.mapEmbedUrl) ? s.contact.mapEmbedUrl : "";

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: t.home },
          { href: "/contact", label: t.contact },
        ]}
        eyebrow={pick(lang, s.site.fullNameEn, s.site.fullNameTa)}
        variant="red"
        title={t.contact}
        alt={ta ? "Contact" : "தொடர்புக்கு"}
        lead={
          ta
            ? "சட்டத்துறை அலுவலகம், மாநில நிர்வாகிகள், உங்கள் மாவட்ட அமைப்பாளர் — அனைவரையும் இங்கிருந்து தொடர்பு கொள்ளலாம்."
            : "Reach the Legal Wing office, its state leadership or your district organiser — all from one place."
        }
      />
      <section className="section">
        <div className="wrap contact-layout">
          <div className="contact-details" data-reveal>
            <dl>
              {address && (
                <div>
                  <dt>{ta ? "முகவரி" : "Office"}</dt>
                  <dd style={{ whiteSpace: "pre-line" }}>{address}</dd>
                </div>
              )}
              {s.contact.phone && (
                <div>
                  <dt>{t.phone}</dt>
                  <dd>
                    <a className="tel" href={`tel:${s.contact.phone.replace(/[^\d+]/g, "")}`}>
                      {s.contact.phone}
                    </a>
                  </dd>
                </div>
              )}
              {s.contact.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${s.contact.email}`} className="link-underline">
                      {s.contact.email}
                    </a>
                  </dd>
                </div>
              )}
              {hours && (
                <div>
                  <dt>{ta ? "அலுவலக நேரம்" : "Office hours"}</dt>
                  <dd>{hours}</dd>
                </div>
              )}
              {state.map((l) => (
                <div key={l.id}>
                  <dt>{pick(lang, l.designationEn, l.designationTa)}</dt>
                  <dd>
                    <strong style={{ fontWeight: 600 }}>{pick(lang, l.nameEn, l.nameTa)}</strong>
                    {l.showPhone && l.phone && (
                      <>
                        <br />
                        <Tel phones={l.phone} show hiddenLabel="" />
                      </>
                    )}
                  </dd>
                </div>
              ))}
              <div>
                <dt>{t.organisers}</dt>
                <dd>
                  <Link href="/district-organisers" className="link-underline">
                    {ta ? "உங்கள் மாவட்ட அமைப்பாளரைக் கண்டறிக" : "Find your district organiser"}
                  </Link>
                </dd>
              </div>
            </dl>
            {socials.length > 0 && (
              <div className="share">
                {socials.map(([k, u]) => (
                  <a key={k} href={u} target="_blank" rel="noopener noreferrer" aria-label={k}>
                    <SocialIcon name={k} />
                  </a>
                ))}
              </div>
            )}
            {mapUrl && (
              <iframe
                src={mapUrl}
                className="map-frame"
                title={ta ? "அலுவலக வரைபடம்" : "Office location map"}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ marginTop: "2rem" }}
              />
            )}
          </div>

          <div className="contact-form" data-reveal style={{ ["--d" as string]: 1 }}>
            <h2>{ta ? "செய்தி அனுப்புக" : "Send a message"}</h2>
            <p style={{ color: "var(--grey)" }}>
              {ta
                ? "உங்கள் கோரிக்கை சட்டத்துறை அலுவலகத்திற்கு அனுப்பப்படும்."
                : "Your message is delivered to the Legal Wing office. Please include an email address or phone number so we can reply."}
            </p>
            <ContactForm
              token={token}
              categories={s.contact.categories}
              labels={{
                name: ta ? "பெயர்" : "Name",
                email: ta ? "மின்னஞ்சல்" : "Email",
                phone: t.phone,
                category: ta ? "வகை" : "Regarding",
                subject: ta ? "பொருள்" : "Subject",
                message: ta ? "செய்தி" : "Message",
                send: ta ? "அனுப்புக" : "Send message",
                sending: ta ? "அனுப்பப்படுகிறது…" : "Sending…",
                thanks: ta
                  ? "நன்றி. உங்கள் செய்தி சட்டத்துறை அலுவலகத்தைச் சென்றடைந்தது."
                  : "Thank you. Your message has reached the Legal Wing office.",
                note: ta
                  ? "இந்தப் படிவம் சட்ட ஆலோசனை வழங்குவதற்கானது அல்ல."
                  : "This form is for enquiries to the Legal Wing office; it does not create an advocate–client relationship.",
                required: ta ? "கட்டாயம்" : "required",
              }}
            />
            <p className="form-note" style={{ marginTop: "1rem" }}>
              {ta ? "உங்கள் தகவல்கள் எவ்வாறு கையாளப்படுகின்றன: " : "How we handle your details: "}
              <Link href="/privacy" className="link-underline">
                {ta ? "தனியுரிமை அறிவிப்பு" : "privacy notice"}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
