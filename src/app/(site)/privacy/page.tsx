import type { Metadata } from "next";
import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { PageHeader } from "@/components/site/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await getDict();
  return {
    title: lang === "ta" ? "தனியுரிமை அறிவிப்பு" : "Privacy notice",
    description: "How the DMK Legal Wing website handles the information you share with it.",
  };
}

const UPDATED = "30 November 2026";
const UPDATED_TA = "30 நவம்பர் 2026";

// This notice describes what the website's code actually does. Update it if the
// site starts collecting anything new (analytics, newsletters, etc.).
const SECTIONS = [
  {
    en: "What we collect",
    ta: "நாங்கள் சேகரிப்பவை",
    bodyEn: [
      "When you send a message through the contact form, we receive the details you enter — your name, email address and/or phone number, the subject of your enquiry, your message, and the category you choose.",
      "With each message we also record the date and the network (IP) address it was sent from. This is used only to prevent spam and abuse of the form.",
      "Browsing the website does not require you to give us any personal information.",
    ],
    bodyTa: [
      "தொடர்பு படிவம் வழியாக நீங்கள் செய்தி அனுப்பும்போது, நீங்கள் உள்ளிடும் விவரங்கள் — பெயர், மின்னஞ்சல் மற்றும்/அல்லது தொலைபேசி எண், பொருள், செய்தி, நீங்கள் தேர்ந்தெடுக்கும் வகை — எங்களுக்குக் கிடைக்கின்றன.",
      "ஒவ்வொரு செய்தியுடனும் அனுப்பப்பட்ட தேதியும் இணைய (IP) முகவரியும் பதிவாகின்றன. இவை தேவையற்ற செய்திகளையும் தவறான பயன்பாட்டையும் தடுக்க மட்டுமே பயன்படுத்தப்படுகின்றன.",
      "இணையதளத்தைப் பார்வையிட எந்தத் தனிப்பட்ட தகவலையும் நீங்கள் அளிக்க வேண்டியதில்லை.",
    ],
  },
  {
    en: "How we use it",
    ta: "எப்படிப் பயன்படுத்துகிறோம்",
    bodyEn: [
      "Your message is used only to read and respond to your enquiry. It can be seen by authorised office-bearers and staff of the Legal Wing who manage the website.",
      "We do not sell your information, use it for advertising, or share it with anyone outside the Legal Wing except where the law requires it.",
    ],
    bodyTa: [
      "உங்கள் செய்தி, உங்கள் கோரிக்கையைப் படித்துப் பதிலளிக்க மட்டுமே பயன்படுத்தப்படுகிறது. இணையதளத்தை நிர்வகிக்கும் சட்டத்துறையின் அங்கீகரிக்கப்பட்ட நிர்வாகிகளும் பணியாளர்களும் மட்டுமே அதைப் பார்க்க முடியும்.",
      "உங்கள் தகவலை விற்பதில்லை, விளம்பரத்திற்குப் பயன்படுத்துவதில்லை; சட்டப்படி தேவைப்படும்போது தவிர சட்டத்துறைக்கு வெளியே யாருடனும் பகிர்வதில்லை.",
    ],
  },
  {
    en: "Cookies and storage",
    ta: "குக்கீகள் மற்றும் சேமிப்பு",
    bodyEn: [
      "The site sets one cookie for visitors, “lang”, which remembers whether you chose தமிழ் or English. It lasts for one year.",
      "If you close the announcement bar, your browser remembers that choice locally so the bar stays closed.",
      "Administrators who sign in receive a secure session cookie that expires after 12 hours of inactivity.",
      "We do not use analytics, advertising or tracking cookies.",
    ],
    bodyTa: [
      "பார்வையாளர்களுக்கு இணையதளம் “lang” எனும் ஒரே ஒரு குக்கீயை அமைக்கிறது; நீங்கள் தமிழ் அல்லது ஆங்கிலம் தேர்ந்தெடுத்ததை இது நினைவில் கொள்கிறது. இது ஓராண்டு நீடிக்கும்.",
      "அறிவிப்புப் பட்டையை மூடினால், அந்தத் தேர்வை உங்கள் உலாவியே நினைவில் வைத்துக்கொள்ளும்.",
      "உள்நுழையும் நிர்வாகிகளுக்கு மட்டும், 12 மணி நேரச் செயலற்ற நிலைக்குப் பின் காலாவதியாகும் பாதுகாப்பான அமர்வுக் குக்கீ அமைக்கப்படுகிறது.",
      "பகுப்பாய்வு, விளம்பரம் அல்லது கண்காணிப்புக் குக்கீகளைப் பயன்படுத்துவதில்லை.",
    ],
  },
  {
    en: "Links to other websites",
    ta: "பிற இணையதள இணைப்புகள்",
    bodyEn: [
      "Share buttons on news and activity pages open WhatsApp, Facebook or X only when you click them; nothing is sent to those services before then.",
      "Articles may link to the news reports they are based on. Those websites have their own privacy policies.",
    ],
    bodyTa: [
      "செய்தி மற்றும் செயல்பாட்டுப் பக்கங்களில் உள்ள பகிர்வுப் பொத்தான்களை நீங்கள் அழுத்தும்போது மட்டுமே WhatsApp, Facebook அல்லது X திறக்கும்; அதற்கு முன் அச்சேவைகளுக்கு எதுவும் அனுப்பப்படுவதில்லை.",
      "கட்டுரைகள் அவற்றின் ஆதாரச் செய்திகளுக்கு இணைப்பு தரலாம். அந்த இணையதளங்களுக்குத் தனித் தனியுரிமைக் கொள்கைகள் உண்டு.",
    ],
  },
  {
    en: "Published contact details",
    ta: "வெளியிடப்பட்ட தொடர்பு விவரங்கள்",
    bodyEn: [
      "Names and phone numbers of office-bearers and district organisers are published on this website with their approval, so that the public can reach them. Any of them may ask for their details to be corrected or removed.",
    ],
    bodyTa: [
      "பொதுமக்கள் தொடர்பு கொள்ளும் வகையில், நிர்வாகிகள் மற்றும் மாவட்ட அமைப்பாளர்களின் பெயர்களும் தொலைபேசி எண்களும் அவர்களின் ஒப்புதலுடன் வெளியிடப்படுகின்றன. தங்கள் விவரங்களைத் திருத்தவோ நீக்கவோ அவர்கள் கோரலாம்.",
    ],
  },
  {
    en: "Your choices",
    ta: "உங்கள் உரிமைகள்",
    bodyEn: [
      "You may ask to see, correct or delete a message you have sent us. Write to us through the contact page and tell us roughly when you sent it.",
    ],
    bodyTa: [
      "நீங்கள் அனுப்பிய செய்தியைப் பார்க்கவோ, திருத்தவோ, நீக்கவோ கோரலாம். தொடர்புப் பக்கம் வழியாக, தோராயமாக எப்போது அனுப்பினீர்கள் என்பதைக் குறிப்பிட்டு எழுதுங்கள்.",
    ],
  },
];

export default async function PrivacyPage() {
  const { lang, t } = await getDict();
  const ta = lang === "ta";
  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: t.home },
          { href: "/privacy", label: ta ? "தனியுரிமை" : "Privacy" },
        ]}
        eyebrow={ta ? `புதுப்பிக்கப்பட்டது: ${UPDATED_TA}` : `Last updated ${UPDATED}`}
        title={ta ? "தனியுரிமை அறிவிப்பு" : "Privacy notice"}
        alt={ta ? "Privacy notice" : "தனியுரிமை அறிவிப்பு"}
        lead={
          ta
            ? "இந்த இணையதளம் நீங்கள் பகிரும் தகவல்களை எவ்வாறு கையாள்கிறது என்பதை எளிய மொழியில் இங்கே விளக்குகிறோம்."
            : "A plain account of how this website handles the information you share with it."
        }
      />
      <section className="section section--white">
        <div className="wrap">
          <ol className="pv">
            {SECTIONS.map((s, i) => (
              <li key={s.en} className="pv__item" data-reveal>
                <span className="pv__n">{String(i + 1).padStart(2, "0")}</span>
                <h2>{ta ? s.ta : s.en}</h2>
                <div className="pv__body">
                  {(ta ? s.bodyTa : s.bodyEn).map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="pv__contact" data-reveal>
            <Link href="/contact" className="link-arrow">
              {ta ? "தனியுரிமை குறித்து எழுத" : "Write to us about privacy"} →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
