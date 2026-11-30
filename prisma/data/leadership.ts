// Source of truth: "Sattaththurai nirvaagigal phone number.pdf" — சட்டத்துறை மாநில நிர்வாகிகள்.
// Tamil names are transcribed from the rendered PDF (the text layer has broken ligatures).
// English transliterations added at the site owner's request on 27 November 2026
// (Kalanithi, Dinesh and Suvai Suresh cross-checked against the organiser list by phone number).
// Place names are translated literally (சென்னை -> Chennai, etc.).

type Group = "STATE" | "JOINT_SECRETARY" | "DEPUTY_SECRETARY" | "HQ_ADVOCATE";

export type LeaderSeed = {
  nameTa: string;
  nameEn?: string;
  group: Group;
  designationEn: string;
  designationTa: string;
  locationTa?: string;
  locationEn?: string;
  phone: string;
  photo?: string;
};

const JS = { group: "JOINT_SECRETARY" as const, designationEn: "Joint Secretary, Legal Wing", designationTa: "சட்டத்துறை இணைச் செயலாளர்" };
const DS = { group: "DEPUTY_SECRETARY" as const, designationEn: "Deputy Secretary, Legal Wing", designationTa: "சட்டத்துறை துணைச் செயலாளர்" };
const HQ = { group: "HQ_ADVOCATE" as const, designationEn: "Headquarters Advocate", designationTa: "தலைமைக் கழக வழக்கறிஞர்" };

const CHENNAI = { locationTa: "சென்னை", locationEn: "Chennai" };

export const leaders: LeaderSeed[] = [
  { nameTa: "திரு. ஆர். விடுதலை", nameEn: "R. Viduthalai", group: "STATE", designationEn: "President, Legal Wing", designationTa: "சட்டத்துறை தலைவர்", phone: "9444401260", photo: "/images/portraits/r-viduthalai.png" },
  { nameTa: "திரு. என். ஆர். இளங்கோ", nameEn: "N. R. Elango", group: "STATE", designationEn: "Secretary, Legal Wing", designationTa: "சட்டத்துறை செயலாளர்", phone: "9499933998", photo: "/images/portraits/n-r-elango.webp" },

  { ...JS, nameTa: "திரு. ஐ. பரந்தாமன்", nameEn: "I. Paranthaman", ...CHENNAI, phone: "9150177717" },
  { ...JS, nameTa: "திரு. கே. எஸ். இரவிச்சந்திரன்", nameEn: "K. S. Ravichandran", ...CHENNAI, phone: "9840022250" },
  { ...JS, nameTa: "திரு. என். மணிராஜ்", nameEn: "N. Maniraj", locationTa: "கரூர்", locationEn: "Karur", phone: "9944931474" },
  { ...JS, nameTa: "திரு. கே. எம். தண்டபாணி", nameEn: "K. M. Dhandapani", locationTa: "கோவை", locationEn: "Coimbatore", phone: "9443042666" },
  { ...JS, nameTa: "திரு. ராதாகிருஷ்ணன்", nameEn: "Radhakrishnan", locationTa: "ஈரோடு", locationEn: "Erode", phone: "9842755335" },
  { ...JS, nameTa: "திரு. அருள்மொழி", nameEn: "Arulmozhi", locationTa: "கோவை", locationEn: "Coimbatore", phone: "9894988933" },
  { ...JS, nameTa: "திரு. ஆர். தாமரைச்செல்வன்", nameEn: "R. Thamaraiselvan", locationTa: "தருமபுரி", locationEn: "Dharmapuri", phone: "9443224000" },
  { ...JS, nameTa: "திரு. ஜே. பச்சையப்பன்", nameEn: "J. Pachaiyappan", ...CHENNAI, phone: "9840260178" },
  { ...JS, nameTa: "திரு. சூரியா வெற்றிக்கொண்டான்", nameEn: "Suriya Vetrikondan", ...CHENNAI, phone: "9443333318" },

  { ...DS, nameTa: "திரு. கே. சந்துரு", nameEn: "K. Chandru", ...CHENNAI, phone: "9444006999" },
  { ...DS, nameTa: "திரு. ரகு", nameEn: "Ragu", ...CHENNAI, phone: "9444413889" },
  { ...DS, nameTa: "திரு. டாக்டர். G. சந்திரபோஸ்", nameEn: "Dr. G. Chandrabose", ...CHENNAI, phone: "9841364135" },
  { ...DS, nameTa: "திரு. மருது கணேஷ்", nameEn: "Marudhu Ganesh", ...CHENNAI, phone: "9840034950" },
  { ...DS, nameTa: "திரு. ராஜா முகமது", nameEn: "Raja Mohamed", locationTa: "திருநெல்வேலி", locationEn: "Tirunelveli", phone: "9943144464" },

  { ...HQ, nameTa: "திரு. கே. ஜே. சரவணன்", nameEn: "K. J. Saravanan", ...CHENNAI, phone: "9841057345" },
  { ...HQ, nameTa: "திரு. வி. கவிகணேசன்", nameEn: "V. Kavi Ganesan", ...CHENNAI, phone: "9884630696" },
  { ...HQ, nameTa: "திரு. கே. மறைமலை", nameEn: "K. Maraimalai", locationTa: "நாகை", locationEn: "Nagai", phone: "9080206042" },
  { ...HQ, nameTa: "திரு. சுவை சுரேஷ்", nameEn: "Suvai Suresh", locationTa: "விழுப்புரம்", locationEn: "Villupuram", phone: "7200122344" },
  { ...HQ, nameTa: "திரு. மனோஜ்", nameEn: "Manoj", locationTa: "தூத்துக்குடி", locationEn: "Thoothukudi", phone: "9944694439" },
  { ...HQ, nameTa: "திரு. தினேஷ்", nameEn: "Dinesh", locationTa: "நாகை", locationEn: "Nagai", phone: "9677719972" },
  { ...HQ, nameTa: "திரு. M. S. P. வீரமணி", nameEn: "M. S. P. Veeramani", locationTa: "திருச்சி", locationEn: "Tiruchirappalli", phone: "9443341564" },
  { ...HQ, nameTa: "திரு. மீஞ்சூர் சுரேஷ்", nameEn: "Minjur Suresh", phone: "7200533999" },
  { ...HQ, nameTa: "திரு. கலாநிதி", nameEn: "Kalanithi", locationTa: "மதுரை வடக்கு", locationEn: "Madurai North", phone: "9047597747" },
];

// Homepage leadership showcase. Portraits supplied with the brief.
// Captions use only widely documented public roles; the Legal Wing roles come from the PDF above.
export const portraits = [
  { nameEn: "Thanthai Periyar", nameTa: "தந்தை பெரியார்", captionEn: "Founder of the Self-Respect Movement", captionTa: "சுயமரியாதை இயக்கத்தின் நிறுவனர்", years: "1879 – 1973", photo: "/images/portraits/thanthai-periyar.png", kind: "LINEAGE" },
  { nameEn: "Arignar Anna", nameTa: "பேரறிஞர் அண்ணா", captionEn: "Founder of the Dravida Munnetra Kazhagam", captionTa: "திராவிட முன்னேற்றக் கழகத்தின் நிறுவனர்", years: "1909 – 1969", photo: "/images/portraits/arignar-anna.png", kind: "LINEAGE" },
  { nameEn: "Kalaignar M. Karunanidhi", nameTa: "கலைஞர் மு. கருணாநிதி", captionEn: "President of the DMK, 1969 – 2018", captionTa: "கழகத் தலைவர், 1969 – 2018", years: "1924 – 2018", photo: "/images/portraits/kalaignar-karunanidhi.png", kind: "LINEAGE" },
  { nameEn: "M. K. Stalin", nameTa: "மு. க. ஸ்டாலின்", captionEn: "President, Dravida Munnetra Kazhagam", captionTa: "தலைவர், திராவிட முன்னேற்றக் கழகம்", years: "", photo: "/images/portraits/mk-stalin.png", kind: "LINEAGE" },
  { nameEn: "R. Viduthalai", nameTa: "ஆர். விடுதலை", captionEn: "President, Legal Wing", captionTa: "சட்டத்துறை தலைவர்", years: "", photo: "/images/portraits/r-viduthalai.png", kind: "WING" },
  { nameEn: "N. R. Elango", nameTa: "என். ஆர். இளங்கோ", captionEn: "Secretary, Legal Wing", captionTa: "சட்டத்துறை செயலாளர்", years: "", photo: "/images/portraits/n-r-elango.webp", kind: "WING" },
] as const;
