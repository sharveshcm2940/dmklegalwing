// Source of truth: "District Organisers Updated List.xlsx - Sheet1.pdf" (ORGANIZERS LIST, 74 entries).
// Names and numbers are transcribed verbatim. Only repeated whitespace inside district
// names has been collapsed (e.g. "CHENNAI  EAST" -> "CHENNAI EAST").
// Split / multiple phone cells were verified against the rendered PDF table:
//   #31 Mayiladuthurai  "9443853843, 9345887425"  -> two numbers
//   #40 Salem Central   "9788321401 / 7010605738" -> two numbers
//   #61 Tirunelveli East "9442283969, 7904768282" -> two numbers
//   #69 Vilupuram South lists two names ("Suresh/ Muthukumar") against one number.

export type OrganiserSeed = {
  serial: number;
  district: string;
  name: string;
  phones: string[];
  region: "TAMIL_NADU" | "PUDUCHERRY";
  notes?: string;
};

const TN = "TAMIL_NADU" as const;
const PY = "PUDUCHERRY" as const;

export const organisers: OrganiserSeed[] = [
  { serial: 1, district: "ARIYALUR", name: "Selvam", phones: ["9786530179"], region: TN },
  { serial: 2, district: "CHENNAI EAST", name: "Duraikannan", phones: ["9094772323"], region: TN },
  { serial: 3, district: "CHENNAI NORTH", name: "Kanikkai Nadhan", phones: ["9940536979"], region: TN },
  { serial: 4, district: "CHENNAI WEST", name: "V. Devendran", phones: ["9840060975"], region: TN },
  { serial: 5, district: "CHENNAI NORTH EAST", name: "K. Lakshmikanthan", phones: ["9841433999"], region: TN },
  { serial: 6, district: "CHENNAI SOUTH", name: "Jegadesan", phones: ["9444912827"], region: TN },
  { serial: 7, district: "CHENNAI SOUTH WEST", name: "Ganesh Pandiyan", phones: ["9003959636"], region: TN },
  { serial: 8, district: "COVAI CITY", name: "S. Anbuchezhiyan", phones: ["9842295720"], region: TN },
  { serial: 9, district: "COVAI NORTH", name: "Palanisami", phones: ["9787382526"], region: TN },
  { serial: 10, district: "COVAI SOUTH", name: "Marutharaj", phones: ["9842285585"], region: TN },
  { serial: 11, district: "CUDDALORE EAST", name: "P. Aruljothi", phones: ["9865620135"], region: TN },
  { serial: 12, district: "CUDDALORE WEST", name: "Arul Kumar", phones: ["9364410222"], region: TN },
  { serial: 13, district: "DHARMAPURI EAST", name: "Sivam", phones: ["9600927455"], region: TN },
  { serial: 14, district: "DHARMAPURI WEST", name: "Chandrasekaran.T", phones: ["9443322142"], region: TN },
  { serial: 15, district: "DINDUGAL EAST", name: "Suresh Kumar", phones: ["9865437227"], region: TN },
  { serial: 16, district: "DINDUGAL WEST", name: "Sundaramoorthy", phones: ["8248435682"], region: TN },
  { serial: 17, district: "ERODE NORTH", name: "R.Raja", phones: ["9842746150"], region: TN },
  { serial: 18, district: "ERODE SOUTH", name: "C.Muthukumar", phones: ["9842708687"], region: TN },
  { serial: 19, district: "KALLAKURICHI NORTH", name: "R.Mohanraj", phones: ["9443397467"], region: TN },
  { serial: 20, district: "KALLAKURICHI SOUTH", name: "Thanushkodi", phones: ["9047191705"], region: TN },
  { serial: 21, district: "KANCHEEPURAM NORTH", name: "Kanakaraj", phones: ["9443114734"], region: TN },
  { serial: 22, district: "KANCHEEPURAM SOUTH", name: "Ramesh", phones: ["9842903199"], region: TN },
  { serial: 23, district: "KANNIYAKUMARI EAST", name: "K. KumarSeralaathan", phones: ["9994769031"], region: TN },
  { serial: 24, district: "KANNIYAKUMARI WEST", name: "M.Joshephraj", phones: ["9443432577"], region: TN },
  { serial: 25, district: "KARUR", name: "Dasa Prakash", phones: ["9789739897"], region: TN },
  { serial: 26, district: "KRISHNAGIRI EAST", name: "E.Venkateshraja", phones: ["9488749919"], region: TN },
  { serial: 27, district: "KRISHNAGIRI WEST", name: "Thimmarayppa.R", phones: ["9688993999"], region: TN },
  { serial: 28, district: "MADURAI CITY", name: "Devasenan", phones: ["9843234335"], region: TN },
  { serial: 29, district: "MADURAI NORTH", name: "Kalanithi", phones: ["9047597747"], region: TN },
  { serial: 30, district: "MADURAI SOUTH", name: "Sivanesan", phones: ["7373996635"], region: TN },
  { serial: 31, district: "MAYILADUTHURAI", name: "V S.Prabhakaran", phones: ["9443853843", "9345887425"], region: TN },
  { serial: 32, district: "NAGAPATTINAM", name: "Dineshkumar", phones: ["9677719972"], region: TN },
  { serial: 33, district: "NAMAKKAL EAST", name: "Ananthababu", phones: ["9976588104"], region: TN },
  { serial: 34, district: "NAMAKKAL WEST", name: "R.Dhanakaran", phones: ["9442150563"], region: TN },
  { serial: 35, district: "PERAMBALUR", name: "Manivannan", phones: ["9597442828"], region: TN },
  { serial: 36, district: "PUDUKOTTAI NORTH", name: "Veeraiya", phones: ["9943846054"], region: TN },
  { serial: 37, district: "PUDUKOTTAI SOUTH", name: "Valarmathi", phones: ["9443445903"], region: TN },
  { serial: 38, district: "RAMANATHAPURAM", name: "Karunanithi", phones: ["8220544797"], region: TN },
  { serial: 39, district: "RANIPET", name: "Nandhakumar", phones: ["9443398999"], region: TN },
  { serial: 40, district: "SALEM CENTRAL", name: "Ram Prakash", phones: ["9788321401", "7010605738"], region: TN },
  { serial: 41, district: "SALEM EAST", name: "S. Arul", phones: ["9894486668"], region: TN },
  { serial: 42, district: "SALEM WEST", name: "S.Sellappan", phones: ["9842735591"], region: TN },
  { serial: 43, district: "SIVAGANGAI", name: "Baskaran", phones: ["9865315719"], region: TN },
  { serial: 44, district: "THANJAVUR CENTRAL", name: "M.Manavalan", phones: ["9047939888"], region: TN },
  { serial: 45, district: "THANJAVUR NORTH", name: "Baskar", phones: ["9443176036"], region: TN },
  { serial: 46, district: "THANJAVUR SOUTH", name: "NRC.Arivazhagan", phones: ["9952496567"], region: TN },
  { serial: 47, district: "THENI NORTH", name: "Asaithambi", phones: ["9360605337"], region: TN },
  { serial: 48, district: "THENI SOUTH", name: "Thanushkodi", phones: ["9940930345"], region: TN },
  { serial: 49, district: "THENKASI NORTH", name: "Pichaiyaa", phones: ["9976905808"], region: TN },
  { serial: 50, district: "THENKASI SOUTH", name: "Thangaraj Pandiyan", phones: ["9360095164"], region: TN },
  { serial: 51, district: "THIRUPPATHUR", name: "Thevakumar", phones: ["9443214191"], region: TN },
  { serial: 52, district: "THIRUVALLUR CENTRAL", name: "Vinoth", phones: ["9841889674"], region: TN },
  { serial: 53, district: "THIRUVALLUR EAST", name: "Gopi", phones: ["9543323454"], region: TN },
  { serial: 54, district: "THIRUVALLUR WEST", name: "Nagaraj", phones: ["9444863865"], region: TN },
  { serial: 55, district: "THIRUVANNAMALAI NORTH", name: "Ashok. G", phones: ["9842312200"], region: TN },
  { serial: 56, district: "THIRUVANNAMALAI SOUTH", name: "N.P.Karthikeyan", phones: ["9443542842"], region: TN },
  { serial: 57, district: "THIRUVARUR", name: "N.Vinayagmurthy", phones: ["9443633464"], region: TN },
  { serial: 58, district: "THOOTHUKUDI NORTH", name: "Alakarsami", phones: ["9791557241"], region: TN },
  { serial: 59, district: "THOOTHUKUDI SOUTH", name: "Selvakumar.P", phones: ["9443133511"], region: TN },
  { serial: 60, district: "TIRUNELVELI CENTRAL", name: "M.Kamini Devan", phones: ["9843819567"], region: TN },
  { serial: 61, district: "TIRUNELVELI EAST", name: "J. Selva Soodaamani", phones: ["9442283969", "7904768282"], region: TN },
  { serial: 62, district: "TIRUPPUR NORTH", name: "M.Parthiban", phones: ["9942496915"], region: TN },
  { serial: 63, district: "TIRUPPUR SOUTH", name: "Ponraj", phones: ["9750004287"], region: TN },
  { serial: 64, district: "TRICHY NORTH", name: "M.G.Rajan", phones: ["9942464435"], region: TN },
  { serial: 65, district: "TRICHY SOUTH", name: "KAV.Dinakaran", phones: ["9345128847"], region: TN },
  { serial: 66, district: "TRICHY CENTRAL", name: "Karal Victor Veerasamiy", phones: ["7598210909"], region: TN },
  { serial: 67, district: "VELLORE", name: "Govindaraj M", phones: ["8098801838"], region: TN },
  { serial: 68, district: "VILUPURAM NORTH", name: "Gobinath", phones: ["9171016067"], region: TN },
  { serial: 69, district: "VILUPURAM SOUTH", name: "Suresh/ Muthukumar", phones: ["7200122344"], region: TN, notes: "Source lists two names against one number." },
  { serial: 70, district: "VIRUDHUNAGAR NORTH", name: "Thirunavukarasu", phones: ["9629374737"], region: TN },
  { serial: 71, district: "VIRUDHUNAGAR SOUTH", name: "L.Murali", phones: ["9443201976"], region: TN },
  { serial: 72, district: "NILAGIRI", name: "Sivasubramaniyam. N", phones: ["9443101321"], region: TN },
  { serial: 73, district: "PUDUCHERRY", name: "S. Parimalam", phones: ["9842382410"], region: PY },
  { serial: 74, district: "KARAIKAL", name: "S.R.Vetriselvan", phones: ["9443127007"], region: PY },
];
