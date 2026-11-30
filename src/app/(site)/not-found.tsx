import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { Arrow } from "@/components/site/ui";

// Shown inside the site chrome when a page calls notFound() (e.g. an unknown article).
export default async function SiteNotFound() {
  const { lang, t } = await getDict();
  const ta = lang === "ta";
  const links = [
    { href: "/", label: t.home },
    { href: "/news", label: t.news },
    { href: "/activities", label: t.activities },
    { href: "/district-organisers", label: t.organisers },
    { href: "/contact", label: t.contact },
  ];
  return (
    <section className="err">
      <div className="wrap err__grid">
        <p className="err__code" aria-hidden="true">
          404
        </p>
        <div>
          <p className="eyebrow">{ta ? "பக்கம் கிடைக்கவில்லை" : "Page not found"}</p>
          <h1 className="err__title">{ta ? "நீங்கள் தேடிய பக்கம் இங்கு இல்லை." : "The page you were looking for is not here."}</h1>
          <p className="err__ta" lang={ta ? "en" : "ta"}>
            {ta ? "The page you were looking for is not here." : "நீங்கள் தேடிய பக்கம் இங்கு இல்லை."}
          </p>
          <p className="err__text">
            {ta
              ? "இது நீக்கப்பட்டிருக்கலாம் அல்லது முகவரி மாறியிருக்கலாம். கீழே உள்ள பக்கங்களிலிருந்து தொடரலாம்."
              : "It may have been removed, or the address may have changed. You can continue from one of these pages."}
          </p>
          <ul className="err__links">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-arrow">
                  {l.label} <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
