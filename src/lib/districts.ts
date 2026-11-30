// Administrative districts of Tamil Nadu (38) and the Union Territory of Puducherry,
// used to place party units on the district map.
// `shape` is the outline in src/data/tn-districts.json. The boundary file predates the
// 2020 creation of Mayiladuthurai, so that district is drawn within Nagapattinam.

export type AdminDistrict = { key: string; en: string; ta: string; shape?: string; ut?: boolean };

export const ADMIN_DISTRICTS: AdminDistrict[] = [
  { key: "Ariyalur", en: "Ariyalur", ta: "அரியலூர்", shape: "Ariyalur" },
  { key: "Chengalpattu", en: "Chengalpattu", ta: "செங்கல்பட்டு", shape: "Chengalpattu" },
  { key: "Chennai", en: "Chennai", ta: "சென்னை", shape: "Chennai" },
  { key: "Coimbatore", en: "Coimbatore", ta: "கோயம்புத்தூர்", shape: "Coimbatore" },
  { key: "Cuddalore", en: "Cuddalore", ta: "கடலூர்", shape: "Cuddalore" },
  { key: "Dharmapuri", en: "Dharmapuri", ta: "தருமபுரி", shape: "Dharmapuri" },
  { key: "Dindigul", en: "Dindigul", ta: "திண்டுக்கல்", shape: "Dindigul" },
  { key: "Erode", en: "Erode", ta: "ஈரோடு", shape: "Erode" },
  { key: "Kallakurichi", en: "Kallakurichi", ta: "கள்ளக்குறிச்சி", shape: "Kallakurichi" },
  { key: "Kancheepuram", en: "Kancheepuram", ta: "காஞ்சிபுரம்", shape: "Kancheepuram" },
  { key: "Kanyakumari", en: "Kanniyakumari", ta: "கன்னியாகுமரி", shape: "Kanyakumari" },
  { key: "Karur", en: "Karur", ta: "கரூர்", shape: "Karur" },
  { key: "Krishnagiri", en: "Krishnagiri", ta: "கிருஷ்ணகிரி", shape: "Krishnagiri" },
  { key: "Madurai", en: "Madurai", ta: "மதுரை", shape: "Madurai" },
  { key: "Mayiladuthurai", en: "Mayiladuthurai", ta: "மயிலாடுதுறை", shape: "Nagapattinam" },
  { key: "Nagapattinam", en: "Nagapattinam", ta: "நாகப்பட்டினம்", shape: "Nagapattinam" },
  { key: "Namakkal", en: "Namakkal", ta: "நாமக்கல்", shape: "Namakkal" },
  { key: "Nilgiris", en: "The Nilgiris", ta: "நீலகிரி", shape: "Nilgiris" },
  { key: "Perambalur", en: "Perambalur", ta: "பெரம்பலூர்", shape: "Perambalur" },
  { key: "Pudukkottai", en: "Pudukkottai", ta: "புதுக்கோட்டை", shape: "Pudukkottai" },
  { key: "Ramanathapuram", en: "Ramanathapuram", ta: "இராமநாதபுரம்", shape: "Ramanathapuram" },
  { key: "Ranipet", en: "Ranipet", ta: "இராணிப்பேட்டை", shape: "Ranipet" },
  { key: "Salem", en: "Salem", ta: "சேலம்", shape: "Salem" },
  { key: "Sivaganga", en: "Sivaganga", ta: "சிவகங்கை", shape: "Sivaganga" },
  { key: "Tenkasi", en: "Tenkasi", ta: "தென்காசி", shape: "Tenkasi" },
  { key: "Thanjavur", en: "Thanjavur", ta: "தஞ்சாவூர்", shape: "Thanjavur" },
  { key: "Theni", en: "Theni", ta: "தேனி", shape: "Theni" },
  { key: "Thiruvallur", en: "Tiruvallur", ta: "திருவள்ளூர்", shape: "Thiruvallur" },
  { key: "Thiruvarur", en: "Tiruvarur", ta: "திருவாரூர்", shape: "Thiruvarur" },
  { key: "Thoothukkudi", en: "Thoothukudi", ta: "தூத்துக்குடி", shape: "Thoothukkudi" },
  { key: "Tiruchirappalli", en: "Tiruchirappalli", ta: "திருச்சிராப்பள்ளி", shape: "Tiruchirappalli" },
  { key: "Tirunelveli", en: "Tirunelveli", ta: "திருநெல்வேலி", shape: "Tirunelveli" },
  { key: "Tirupathur", en: "Tirupathur", ta: "திருப்பத்தூர்", shape: "Tirupathur" },
  { key: "Tiruppur", en: "Tiruppur", ta: "திருப்பூர்", shape: "Tiruppur" },
  { key: "Tiruvannamalai", en: "Tiruvannamalai", ta: "திருவண்ணாமலை", shape: "Tiruvannamalai" },
  { key: "Vellore", en: "Vellore", ta: "வேலூர்", shape: "Vellore" },
  { key: "Viluppuram", en: "Viluppuram", ta: "விழுப்புரம்", shape: "Viluppuram" },
  { key: "Virudhunagar", en: "Virudhunagar", ta: "விருதுநகர்", shape: "Virudhunagar" },
  { key: "Puducherry", en: "Puducherry", ta: "புதுச்சேரி", ut: true },
  { key: "Karaikal", en: "Karaikal", ta: "காரைக்கால்", ut: true },
];

const PREFIX: [RegExp, string][] = [
  [/^CHENNAI\b/, "Chennai"],
  [/^COVAI\b/, "Coimbatore"],
  [/^DINDUGAL\b/, "Dindigul"],
  [/^KANNIYAKUMARI\b/, "Kanyakumari"],
  [/^NILAGIRI\b/, "Nilgiris"],
  [/^PUDUKOTTAI\b/, "Pudukkottai"],
  [/^SIVAGANGAI\b/, "Sivaganga"],
  [/^THENKASI\b/, "Tenkasi"],
  [/^THIRUPPATHUR\b/, "Tirupathur"],
  [/^THIRUVALLUR\b/, "Thiruvallur"],
  [/^THIRUVANNAMALAI\b/, "Tiruvannamalai"],
  [/^THIRUVARUR\b/, "Thiruvarur"],
  [/^THOOTHUKUDI\b/, "Thoothukkudi"],
  [/^TRICHY\b/, "Tiruchirappalli"],
  [/^VILUPURAM\b/, "Viluppuram"],
];

/** Best-effort mapping from a party unit name (e.g. "COVAI NORTH") to its administrative district. */
export function unitToDistrict(unit: string): string | null {
  const u = unit.toUpperCase().replace(/\s+/g, " ").trim();
  for (const [re, key] of PREFIX) if (re.test(u)) return key;
  const base = u.replace(/\s+(NORTH EAST|SOUTH WEST|NORTH|SOUTH|EAST|WEST|CENTRAL|CITY)$/, "");
  const hit = ADMIN_DISTRICTS.find((d) => d.key.toUpperCase() === base || d.en.toUpperCase() === base);
  return hit?.key ?? null;
}

export const districtByKey = (key?: string | null) => ADMIN_DISTRICTS.find((d) => d.key === key);

// Party units often use the familiar short form of a district's name.
const UNIT_BASE_TA: [RegExp, string][] = [
  [/^COVAI\b/, "கோவை"],
  [/^TRICHY\b/, "திருச்சி"],
];
const DIRECTION_TA: [RegExp, string][] = [
  [/\sNORTH EAST$/, "வடகிழக்கு"],
  [/\sSOUTH WEST$/, "தென்மேற்கு"],
  [/\sNORTH$/, "வடக்கு"],
  [/\sSOUTH$/, "தெற்கு"],
  [/\sEAST$/, "கிழக்கு"],
  [/\sWEST$/, "மேற்கு"],
  [/\sCENTRAL$/, "மத்திய"],
  [/\sCITY$/, "மாநகர்"],
];

/** Tamil name for a party unit, e.g. "CHENNAI NORTH EAST" -> "சென்னை வடகிழக்கு". */
export function unitToTamil(unit: string): string | null {
  const u = unit.toUpperCase().replace(/\s+/g, " ").trim();
  let base: string | null = null;
  for (const [re, ta] of UNIT_BASE_TA) if (re.test(u)) base = ta;
  if (!base) base = districtByKey(unitToDistrict(u))?.ta ?? null;
  if (!base) return null;
  const dir = DIRECTION_TA.find(([re]) => re.test(u))?.[1];
  return dir ? `${base} ${dir}` : base;
}
