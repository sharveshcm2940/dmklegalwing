// Fixed categories, bilingual. Keys are stored in the database.

export type Cat = { key: string; en: string; ta: string };

export const ACTIVITY_CATEGORIES: Cat[] = [
  { key: "legal-awareness", en: "Legal awareness programme", ta: "சட்ட விழிப்புணர்வு நிகழ்ச்சி" },
  { key: "conference", en: "Legal conference", ta: "சட்ட மாநாடு" },
  { key: "advocate-meeting", en: "Advocate meeting", ta: "வழக்கறிஞர் கூட்டம்" },
  { key: "public-initiative", en: "Public legal awareness initiative", ta: "பொது சட்ட விழிப்புணர்வு முன்னெடுப்பு" },
  { key: "seminar", en: "Seminar", ta: "கருத்தரங்கம்" },
  { key: "organisational", en: "Organisational meeting", ta: "அமைப்புக் கூட்டம்" },
  { key: "other", en: "Other official activity", ta: "பிற அதிகாரப்பூர்வ செயல்பாடு" },
];

export const NEWS_CATEGORIES: Cat[] = [
  { key: "announcement", en: "Announcement", ta: "அறிவிப்பு" },
  { key: "press-release", en: "Press release", ta: "பத்திரிகைச் செய்தி" },
  { key: "legal-update", en: "Legal update", ta: "சட்டச் செய்தி" },
  { key: "organisation", en: "Organisation", ta: "அமைப்பு" },
  { key: "event", en: "Event", ta: "நிகழ்வு" },
];

export const RESOURCE_CATEGORIES: Cat[] = [
  { key: "legal-document", en: "Legal documents", ta: "சட்ட ஆவணங்கள்" },
  { key: "government-notification", en: "Government notifications", ta: "அரசு அறிவிக்கைகள்" },
  { key: "circular", en: "Circulars", ta: "சுற்றறிக்கைகள்" },
  { key: "publication", en: "Publications", ta: "வெளியீடுகள்" },
  { key: "order", en: "Important orders", ta: "முக்கிய ஆணைகள்" },
  { key: "other", en: "Other official documents", ta: "பிற அதிகாரப்பூர்வ ஆவணங்கள்" },
];

export const GALLERY_CATEGORIES: Cat[] = [
  { key: "events", en: "Events", ta: "நிகழ்வுகள்" },
  { key: "conferences", en: "Conferences", ta: "மாநாடுகள்" },
  { key: "awareness", en: "Awareness programmes", ta: "விழிப்புணர்வு நிகழ்ச்சிகள்" },
  { key: "meetings", en: "Meetings", ta: "கூட்டங்கள்" },
  { key: "archive", en: "Archive", ta: "ஆவணக் காப்பகம்" },
];

export const LEADER_GROUPS = [
  { key: "STATE", en: "State Legal Wing Leadership", ta: "சட்டத்துறை மாநில நிர்வாகிகள்" },
  { key: "JOINT_SECRETARY", en: "Joint Secretaries", ta: "சட்டத்துறை இணைச் செயலாளர்கள்" },
  { key: "DEPUTY_SECRETARY", en: "Deputy Secretaries", ta: "சட்டத்துறை துணைச் செயலாளர்கள்" },
  { key: "HQ_ADVOCATE", en: "Headquarters Advocates", ta: "தலைமைக் கழக வழக்கறிஞர்கள்" },
] as const;

export function catLabel(list: Cat[], key: string, lang: "en" | "ta" = "en") {
  const c = list.find((x) => x.key === key);
  return c ? c[lang] : key;
}
