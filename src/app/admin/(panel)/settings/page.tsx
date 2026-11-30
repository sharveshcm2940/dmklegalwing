import Link from "next/link";
import { requireUser, AREA_ROLE, hasRole } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { Area, Check, Field, Fieldset, PageTitle, Select } from "@/components/admin/fields";
import { ActionForm, Flash, ImageInput, SubmitButton } from "@/components/admin/forms";
import { saveSettings, createBackup } from "../../actions/system";

export const metadata = { title: "Website settings" };

const TABS = [
  { key: "site", label: "Identity & language" },
  { key: "hero", label: "Homepage hero" },
  { key: "announcement", label: "Announcement bar" },
  { key: "about", label: "About content" },
  { key: "contact", label: "Contact & social" },
  { key: "footer", label: "Footer" },
];

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ tab?: string; saved?: string }> }) {
  const user = await requireUser(AREA_ROLE.settings);
  const sp = await searchParams;
  const tab = TABS.some((t) => t.key === sp.tab) ? sp.tab! : "site";
  const s = await getSettings();

  return (
    <>
      <Flash message={sp.saved ? "Settings saved." : undefined} />
      <PageTitle title="Website settings" subtitle="Changes take effect on the public website immediately." />
      <nav className="a-actions" style={{ marginBottom: "1.25rem" }} aria-label="Settings sections">
        {TABS.map((t) => (
          <Link key={t.key} href={`/admin/settings?tab=${t.key}`} className={`a-btn a-btn--sm ${t.key === tab ? "a-btn--primary" : "a-btn--secondary"}`}>
            {t.label}
          </Link>
        ))}
      </nav>

      <ActionForm action={saveSettings} encType key={tab}>
        <input type="hidden" name="section" value={tab} />

        {tab === "site" && (
          <>
            <Fieldset legend="Identity">
              <Field label="Short name (English)" name="nameEn" defaultValue={s.site.nameEn} required maxLength={80} />
              <Field label="Short name (Tamil)" name="nameTa" defaultValue={s.site.nameTa} lang="ta" required maxLength={80} />
              <Field label="Full name (English)" name="fullNameEn" defaultValue={s.site.fullNameEn} maxLength={160} />
              <Field label="Full name (Tamil)" name="fullNameTa" defaultValue={s.site.fullNameTa} lang="ta" maxLength={200} />
              <Area label="Search engine description (English)" name="seoDescriptionEn" defaultValue={s.site.seoDescriptionEn} rows={2} maxLength={300} />
              <Area label="Search engine description (Tamil)" name="seoDescriptionTa" defaultValue={s.site.seoDescriptionTa} rows={2} maxLength={500} lang="ta" />
              <div className="a-span">
                <ImageInput name="logo" label="Logo" current={s.site.logo} hint="PNG or WebP with a light background works best." />
              </div>
            </Fieldset>
            <Fieldset legend="Language">
              <Select
                label="Default language for new visitors"
                name="defaultLang"
                defaultValue={s.site.defaultLang}
                options={[
                  { value: "en", label: "English" },
                  { value: "ta", label: "தமிழ் (Tamil)" },
                ]}
              />
              <div style={{ alignSelf: "end" }}>
                <Check name="tamilEnabled" label="Offer the தமிழ் / English language switch" defaultChecked={s.site.tamilEnabled} />
              </div>
            </Fieldset>
          </>
        )}

        {tab === "hero" && (
          <Fieldset legend="Homepage hero">
            <Field label="Kicker (English)" name="kickerEn" defaultValue={s.hero.kickerEn} maxLength={120} />
            <Field label="Kicker (Tamil)" name="kickerTa" defaultValue={s.hero.kickerTa} lang="ta" maxLength={200} />
            <Field label="Headline (English)" name="headlineEn" defaultValue={s.hero.headlineEn} required maxLength={120} />
            <Field label="Headline (Tamil)" name="headlineTa" defaultValue={s.hero.headlineTa} lang="ta" maxLength={200} />
            <Area label="Introduction (English)" name="introEn" defaultValue={s.hero.introEn} rows={3} maxLength={500} span={false} />
            <Area label="Introduction (Tamil)" name="introTa" defaultValue={s.hero.introTa} rows={3} maxLength={800} lang="ta" span={false} />
            <Field label="Primary button (English)" name="primaryLabelEn" defaultValue={s.hero.primaryLabelEn} maxLength={60} />
            <Field label="Primary button (Tamil)" name="primaryLabelTa" defaultValue={s.hero.primaryLabelTa} lang="ta" maxLength={100} />
            <Field label="Primary button link" name="primaryHref" defaultValue={s.hero.primaryHref} maxLength={200} span hint="A page on this site (e.g. /about) or an https:// address." />
            <Field label="Secondary link (English)" name="secondaryLabelEn" defaultValue={s.hero.secondaryLabelEn} maxLength={60} />
            <Field label="Secondary link (Tamil)" name="secondaryLabelTa" defaultValue={s.hero.secondaryLabelTa} lang="ta" maxLength={100} />
            <Field label="Secondary link address" name="secondaryHref" defaultValue={s.hero.secondaryHref} maxLength={200} span />
          </Fieldset>
        )}

        {tab === "announcement" && (
          <Fieldset legend="Announcement bar" description="Up to five announcements; with more than one they rotate. Visitors can dismiss the bar.">
            <div className="a-span">
              <Check name="enabled" label="Show the announcement bar" defaultChecked={s.announcement.enabled} />
            </div>
            {Array.from({ length: 5 }, (_, i) => {
              const it = s.announcement.items[i];
              return (
                <div key={i} className="a-span a-grid" style={{ paddingTop: "1rem", borderTop: "1px solid var(--a-line)" }}>
                  <Field label={`Announcement ${i + 1} (English)`} name={`a${i}_en`} defaultValue={it?.textEn} maxLength={240} />
                  <Field label={`அறிவிப்பு ${i + 1} (Tamil)`} name={`a${i}_ta`} defaultValue={it?.textTa} lang="ta" maxLength={400} />
                  <Field label="Link (optional)" name={`a${i}_href`} defaultValue={it?.href} maxLength={200} span />
                </div>
              );
            })}
          </Fieldset>
        )}

        {tab === "about" && (
          <>
            <p className="a-alert a-alert--info">
              The initial text restates only what the supplied documents establish. Replace it with approved official wording before launch. Objectives: one per line.
            </p>
            {(
              [
                ["overview", "Overview"],
                ["purpose", "Purpose statement"],
                ["identity", "Organisational identity"],
                ["history", "Historical background"],
                ["objectives", "Objectives (one per line)"],
                ["activities", "Legal activities"],
                ["responsibilities", "Institutional responsibilities"],
                ["awareness", "Legal awareness initiatives"],
              ] as const
            ).map(([k, label]) => (
              <Fieldset key={k} legend={label}>
                <Area label="English" name={`${k}En`} defaultValue={s.about[`${k}En`]} rows={4} maxLength={6000} span={false} />
                <Area label="தமிழ்" name={`${k}Ta`} defaultValue={s.about[`${k}Ta`]} rows={4} maxLength={6000} lang="ta" span={false} />
              </Fieldset>
            ))}
          </>
        )}

        {tab === "contact" && (
          <>
            <Fieldset legend="Official contact details" description="Only enter verified details. Empty fields are hidden on the website.">
              <Area label="Office address (English)" name="addressEn" defaultValue={s.contact.addressEn} rows={3} maxLength={600} span={false} />
              <Area label="Office address (Tamil)" name="addressTa" defaultValue={s.contact.addressTa} rows={3} maxLength={900} lang="ta" span={false} />
              <Field label="Office phone" name="phone" type="tel" defaultValue={s.contact.phone} maxLength={40} />
              <Field
                label="Office email"
                name="email"
                type="email"
                defaultValue={s.contact.email}
                maxLength={200}
                hint={
                  process.env.SMTP_URL
                    ? "Contact-form enquiries are also emailed to this address."
                    : "Contact-form enquiries will be emailed here once SMTP_URL is configured on the server."
                }
              />
              <Field label="Office hours (English)" name="hoursEn" defaultValue={s.contact.hoursEn} maxLength={200} />
              <Field label="Office hours (Tamil)" name="hoursTa" defaultValue={s.contact.hoursTa} lang="ta" maxLength={300} />
              <Field
                label="Google Maps embed link"
                name="mapEmbedUrl"
                defaultValue={s.contact.mapEmbedUrl}
                maxLength={1500}
                span
                hint="Optional. Only add for an officially verified address. In Google Maps: Share → Embed a map → copy the src address."
              />
              <Area label="Contact form categories (one per line)" name="categories" defaultValue={s.contact.categories.join("\n")} rows={5} maxLength={2000} />
            </Fieldset>
            <Fieldset legend="Social media" description="Add only verified official accounts (https:// links).">
              <Field label="Facebook" name="facebook" type="url" defaultValue={s.social.facebook} />
              <Field label="X (Twitter)" name="x" type="url" defaultValue={s.social.x} />
              <Field label="Instagram" name="instagram" type="url" defaultValue={s.social.instagram} />
              <Field label="YouTube" name="youtube" type="url" defaultValue={s.social.youtube} />
            </Fieldset>
          </>
        )}

        {tab === "footer" && (
          <Fieldset legend="Footer">
            <Area label="Short description (English)" name="blurbEn" defaultValue={s.footer.blurbEn} rows={2} maxLength={400} span={false} />
            <Area label="Short description (Tamil)" name="blurbTa" defaultValue={s.footer.blurbTa} rows={2} maxLength={600} lang="ta" span={false} />
            <Field label="Copyright line (English)" name="copyrightEn" defaultValue={s.footer.copyrightEn} maxLength={200} />
            <Field label="Copyright line (Tamil)" name="copyrightTa" defaultValue={s.footer.copyrightTa} lang="ta" maxLength={300} />
          </Fieldset>
        )}

        <SubmitButton>Save {TABS.find((t) => t.key === tab)!.label.toLowerCase()}</SubmitButton>
      </ActionForm>

      {hasRole(user.role, "SUPER_ADMIN") && (
        <section className="a-panel" style={{ marginTop: "2.5rem" }}>
          <div className="a-panel__head">
            <h2>Database backup</h2>
          </div>
          <div className="a-panel__body">
            <p className="a-muted" style={{ marginTop: 0 }}>
              Writes a consistent snapshot of the database to the server’s <code>backups/</code> folder. Schedule <code>npm run backup</code> daily as well, and copy
              backups and the <code>storage/</code> folder off the server.
            </p>
            <ActionForm action={createBackup}>
              <SubmitButton variant="secondary" pendingText="Backing up…">
                Create backup now
              </SubmitButton>
            </ActionForm>
          </div>
        </section>
      )}
    </>
  );
}
