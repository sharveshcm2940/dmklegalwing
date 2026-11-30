import { cookies } from "next/headers";
import { getSettings } from "./settings";

export type Lang = "en" | "ta";
export const LANG_COOKIE = "lang";

export async function getLang(): Promise<Lang> {
  const jar = await cookies();
  const c = jar.get(LANG_COOKIE)?.value;
  const s = await getSettings();
  if (!s.site.tamilEnabled) return "en";
  if (c === "ta" || c === "en") return c;
  return s.site.defaultLang;
}

/**
 * Pick the value for the active language, falling back to the other language when
 * one is empty (e.g. an office-bearer whose English spelling is not yet approved).
 */
export function pick(lang: Lang, en: string | null | undefined, ta: string | null | undefined) {
  const e = en?.trim() ? en : "";
  const t = ta?.trim() ? ta : "";
  return lang === "ta" ? t || e : e || t;
}

const en = {
  home: "Home",
  about: "About Us",
  leadership: "Leadership",
  activities: "Activities",
  news: "News & Updates",
  resources: "Resources",
  gallery: "Gallery",
  organisers: "District Organisers",
  contact: "Contact",
  skip: "Skip to content",
  menu: "Menu",
  close: "Close",
  readMore: "Read more",
  viewAll: "View all",
  search: "Search",
  allCategories: "All categories",
  allRegions: "All regions",
  noResults: "Nothing matches these filters.",
  download: "Download",
  view: "View",
  published: "Published",
  location: "Location",
  date: "Date",
  share: "Share",
  related: "Related",
  previous: "Previous",
  next: "Next",
  page: "Page",
  of: "of",
  dismiss: "Dismiss announcement",
  call: "Call",
  numberOnRequest: "Number on request",
  district: "District",
  organiser: "Organiser",
  phone: "Phone",
  region: "Region",
  tamilNadu: "Tamil Nadu",
  puducherry: "Puducherry & Karaikal",
  sortAZ: "A – Z",
  sortZA: "Z – A",
  sortSerial: "List order",
  emptyActivities: "Activities will appear here once they are published by the Legal Wing office.",
  emptyNews: "News and announcements will appear here once they are published.",
  emptyResources: "Documents will appear here once they are published.",
  emptyGallery: "Photographs will appear here once albums are published.",
  photos: "photographs",
  fromDate: "From",
  toDate: "To",
  apply: "Apply",
  reset: "Reset",
  featured: "Featured",
  latest: "Latest",
  backTo: "Back to",
  stateLeadership: "State Legal Wing Leadership",
  jointSecretaries: "Joint Secretaries",
  deputySecretaries: "Deputy Secretaries",
  hqAdvocates: "Headquarters Advocates",
  lineage: "The Dravidian lineage",
  wingLeaders: "Leading the Legal Wing",
  exploreDirectory: "Explore the full directory",
  districtsCovered: "district units",
  officeBearers: "state office-bearers",
};

export type Dict = typeof en;

const ta: Dict = {
  home: "முகப்பு",
  about: "எங்களைப் பற்றி",
  leadership: "தலைமை",
  activities: "செயல்பாடுகள்",
  news: "செய்திகள்",
  resources: "ஆவணங்கள்",
  gallery: "புகைப்படங்கள்",
  organisers: "மாவட்ட அமைப்பாளர்கள்",
  contact: "தொடர்புக்கு",
  skip: "உள்ளடக்கத்திற்குச் செல்ல",
  menu: "பட்டியல்",
  close: "மூடு",
  readMore: "மேலும் படிக்க",
  viewAll: "அனைத்தும்",
  search: "தேடுக",
  allCategories: "அனைத்து வகைகள்",
  allRegions: "அனைத்து பகுதிகள்",
  noResults: "பொருந்தும் முடிவுகள் இல்லை.",
  download: "பதிவிறக்கம்",
  view: "பார்க்க",
  published: "வெளியீடு",
  location: "இடம்",
  date: "தேதி",
  share: "பகிர்க",
  related: "தொடர்புடையவை",
  previous: "முந்தைய",
  next: "அடுத்த",
  page: "பக்கம்",
  of: "/",
  dismiss: "அறிவிப்பை மூடு",
  call: "அழைக்க",
  numberOnRequest: "கோரிக்கையின் பேரில்",
  district: "மாவட்டம்",
  organiser: "அமைப்பாளர்",
  phone: "தொலைபேசி",
  region: "பகுதி",
  tamilNadu: "தமிழ்நாடு",
  puducherry: "புதுச்சேரி & காரைக்கால்",
  sortAZ: "அ – ஃ",
  sortZA: "ஃ – அ",
  sortSerial: "பட்டியல் வரிசை",
  emptyActivities: "சட்டத்துறை அலுவலகம் வெளியிட்டதும் செயல்பாடுகள் இங்கே இடம்பெறும்.",
  emptyNews: "செய்திகளும் அறிவிப்புகளும் வெளியிடப்பட்டதும் இங்கே இடம்பெறும்.",
  emptyResources: "ஆவணங்கள் வெளியிடப்பட்டதும் இங்கே இடம்பெறும்.",
  emptyGallery: "புகைப்படத் தொகுப்புகள் வெளியிடப்பட்டதும் இங்கே இடம்பெறும்.",
  photos: "படங்கள்",
  fromDate: "முதல்",
  toDate: "வரை",
  apply: "செயல்படுத்து",
  reset: "மீட்டமை",
  featured: "சிறப்புச் செய்தி",
  latest: "சமீபத்தியவை",
  backTo: "திரும்ப",
  stateLeadership: "சட்டத்துறை மாநில நிர்வாகிகள்",
  jointSecretaries: "சட்டத்துறை இணைச் செயலாளர்கள்",
  deputySecretaries: "சட்டத்துறை துணைச் செயலாளர்கள்",
  hqAdvocates: "தலைமைக் கழக வழக்கறிஞர்கள்",
  lineage: "திராவிட இயக்க மரபு",
  wingLeaders: "சட்டத்துறை தலைமை",
  exploreDirectory: "முழுப் பட்டியலைக் காண்க",
  districtsCovered: "மாவட்ட அமைப்புகள்",
  officeBearers: "மாநில நிர்வாகிகள்",
};

export const dictionaries: Record<Lang, Dict> = { en, ta };

export async function getDict() {
  const lang = await getLang();
  return { lang, t: dictionaries[lang] };
}
