import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();
const ist = (s: string) => new Date(`${s}+05:30`);

async function main() {
  console.log("Seeding real content for news, activities, gallery, resources...");

  // ==========================================
  // 1. ACTIVITIES (நிகழ்வுகள் & செயல்பாடுகள்)
  // ==========================================
  const activities = [
    {
      slug: "third-state-conference-2025",
      title: "Third State Conference of the DMK Legal Wing",
      titleTa: "திமுக சட்டத்துறையின் மூன்றாவது மாநில மாநாடு",
      summary:
        "The Legal Wing's third state conference in Chennai brought together eminent jurists, a former Chief Election Commissioner and senior journalists to deliberate on 'One Nation, One Election' and constitutional federalism.",
      summaryTa:
        "சென்னையில் நடைபெற்ற சட்டத்துறையின் மூன்றாவது மாநில மாநாட்டில், 'ஒரே நாடு ஒரே தேர்தல்' திட்டம் மற்றும் கூட்டாட்சிப் பாதுகாப்பு குறித்து மூத்த வழக்கறிஞர்கள், முன்னாள் தலைமைத் தேர்தல் ஆணையர் மற்றும் முன்னணிப் பத்திரிகையாளர்கள் உரையாற்றினர்.",
      body: `The DMK Legal Wing held its landmark Third State Conference in Chennai on Saturday, 18 January 2025, at St George's Anglo-Indian Higher Secondary School. The conference was formally inaugurated by the party's General Secretary and Minister for Water Resources, Duraimurugan.

## One Nation, One Election & Constitutional Federalism

The principal plenary examined the Union government's "One Nation, One Election" proposal. The panel brought together distinguished legal thinkers and commentators:
- **Kapil Sibal**, Senior Advocate and Member of Parliament, argued that premature dissolution of democratically elected state assemblies violates the basic structure doctrine of the Constitution.
- **Dr. S. Y. Quraishi**, former Chief Election Commissioner of India, dispelled claims regarding the Model Code of Conduct paralysing administration, emphasising that governance continues unhindered while only policy announcements are deferred during elections.
- **N. Ram**, Director of The Hindu Publishing Group, highlighted the constitutional challenges simultaneous elections pose to multi-party democracy and regional representation.

Senior Advocate **N. R. Elango**, MP and Secretary of the DMK Legal Wing, stated that the conference was the first comprehensive symposium convened by a political party on simultaneous elections following the Union committee report.

## Resolutions Adopted

The conference delegates unanimously passed key resolutions:
1. Reaffirming that the federal structure is an inviolable basic feature of the Indian Constitution.
2. Opposing unilateral simultaneous election mechanisms that curtail state legislative mandates.
3. Expanding constituency-level legal clinics and welfare assistance desks for disadvantaged citizens.

Party President and Chief Minister of Tamil Nadu, **M. K. Stalin**, delivered the valedictory address, calling upon legal fraternity members to serve as vigilant custodians of constitutional morality and social justice.`,
      bodyTa: `திமுக சட்டத்துறையின் வரலாற்றுச் சிறப்புமிக்க மூன்றாவது மாநில மாநாடு 2025 ஜனவரி 18, சனிக்கிழமை அன்று சென்னை செயின்ட் ஜார்ஜ் ஆங்கிலோ இந்தியன் மேல்நிலைப் பள்ளி வளாகத்தில் எழுச்சியுடன் நடைபெற்றது. கழகப் பொதுச் செயலாளரும் நீர்வளத்துறை அமைச்சருமான துரைமுருகன் மாநாட்டுக் கொடியேற்றித் தொடக்கி வைத்தார்.

## ஒரே நாடு ஒரே தேர்தல் & கூட்டாட்சித் தத்துவம்

ஒன்றிய அரசின் 'ஒரே நாடு ஒரே தேர்தல்' திட்டம் குறித்த முதன்மை சிறப்புக் கருத்தரங்கில் நாட்டின் முன்னணிச் சட்ட வல்லுநர்கள் பங்கேற்றனர்:
- மூத்த வழக்கறிஞரும் நாடாளுமன்ற உறுப்பினருமான **கபில் சிபல்**, தேர்ந்தெடுக்கப்பட்ட மாநில சட்டமன்றங்களின் பதவிக்காலத்தை முன்கூட்டியே முடிப்பது அரசியல் சாசனத்தின் அடிப்படைக் கட்டமைப்புக்கு எதிரானது என வாதிட்டார்.
- முன்னாள் தலைமைத் தேர்தல் ஆணையர் **எஸ். ஒய். குரைஷி**, தேர்தல் நடத்தை விதிகள் நிர்வாகத்தை முடக்குவதில்லை என்றும், கொள்கை முடிவுகளை மட்டுமே தற்காலிகமாக நிறுத்துகிறது என்றும் தெளிவுபடுத்தினார்.
- மூத்த பத்திரிகையாளர் **என். ராம்**, இத்திட்டம் பன்முகக் கூட்டாட்சி அமைப்புக்கு விடுக்கும் சவால்களை விளக்கினார்.

சட்டத்துறைச் செயலாளரும் மூத்த வழக்கறிஞருமான **என். ஆர். இளங்கோ** எம்.பி., ஒன்றிய அரசின் உயர்நிலைக் குழு அறிக்கை வெளியான பிறகு, அரசியல் இயக்கம் ஒன்றினால் நடத்தப்பட்ட முதல் விரிவான ஆய்வரங்கம் இதுவென்று குறிப்பிட்டார்.

## நிறைவேற்றப்பட்ட தீர்மானங்கள்

1. இந்திய அரசியல் சாசனத்தின் கூட்டாட்சித் தத்துவத்தைப் பாதுகாப்பது.
2. மாநிலங்களின் இறையாண்மையைப் பாதிக்கும் ஒரே நேரத் தேர்தல் நடைமுறையை எதிர்ப்பது.
3. தொகுதிதோறும் சட்ட உதவி மையங்களை அமைத்து எளிய மக்களுக்கு நீதி கிடைக்கச் செய்வது.

மாநாட்டின் நிறைவுரையை கழகத் தலைவரும் தமிழ்நாடு முதலமைச்சருமான **மு. க. ஸ்டாலின்** ஆற்றி, சட்டத்துறை வழக்கறிஞர்கள் சமூக நீதியின் காவலர்களாக விளங்க வேண்டும் என்று வழிகாட்டினார்.`,
      category: "conference",
      date: ist("2025-01-18T09:30:00"),
      location: "St George's Anglo-Indian School, Chennai",
      locationTa: "செயின்ட் ஜார்ஜ் ஆங்கிலோ இந்தியன் பள்ளி, சென்னை",
      coverImage: "/images/dmk-legal-conference.jpg",
      coverAlt: "DMK Legal Wing Third State Conference Dias",
      status: "PUBLISHED",
      publishedAt: ist("2025-01-18T18:00:00"),
    },
    {
      slug: "cadre-and-social-media-legal-helpline-hub-network",
      title: "Cadre & Social-Media Legal Helpline Network Across 10 Regional Hubs",
      titleTa: "கழகத்தினர் மற்றும் சமூக வலைத்தள ஆதரவாளர்களுக்கு 10 மண்டலங்களில் சட்ட உதவி மையம்",
      summary:
        "Senior Advocate N. R. Elango and DMK Organising Secretary R. S. Bharathi operationalised a coordinated legal assistance helpline across 10 strategic regional zones.",
      summaryTa:
        "மூத்த வழக்கறிஞர் என். ஆர். இளங்கோ மற்றும் திமுக அமைப்புச் செயலாளர் ஆர். எஸ். பாரதி ஆகியோர் 10 மண்டலங்களில் ஒருங்கிணைந்த சட்ட உதவி மையத்தை அறிவித்துச் செயல்படுத்தினர்.",
      body: `On 25 May 2026, Senior Advocate N. R. Elango and DMK Organising Secretary R. S. Bharathi announced the formal establishment of a coordinated intra-party legal helpline network to provide immediate assistance to party cadres, democratic activists, and social-media commentators facing targeted or unlawful legal proceedings.

## Ten Coordinated Regional Hubs

Special advocate teams with designated coordinators were assigned across ten nodal regions:
- **Chennai Metropolitan Area** (Principal Seat)
- **Kancheepuram & Chengalpattu Zone**
- **Coimbatore & Western Districts**
- **Madurai & Southern Region**
- **Tiruchirappalli & Central Delta**
- **Salem & Dharmapuri Hub**
- **Thoothukudi, Tirunelveli & Tenkasi**
- **Dindigul & Theni Region**
- **Virudhunagar & Ramanathapuram**
- **Tiruvannamalai & Northern Districts**

The initiative ensures immediate bail representation, zero-FIR guidance, and protection of speech rights guaranteed under Article 19(1)(a) of the Constitution.`,
      bodyTa: `கழகத் தோழர்கள், ஜனநாயகச் செயல்பாட்டாளர்கள் மற்றும் சமூக வலைத்தளங்களில் கருத்துத் தெரிவிக்கும் ஆதரவாளர்கள் மீது புனையப்படும் வழக்குகளை சட்டரீதியாக எதிர்கொள்ள 10 மண்டலங்களில் சட்ட உதவி மையம் அமைக்கப்படுவதாக மூத்த வழக்கறிஞர் என். ஆர். இளங்கோ மற்றும் கழக அமைப்புச் செயலாளர் ஆர். எஸ். பாரதி அறிவித்தனர்.

## 10 மண்டல சட்ட மையங்கள்

சென்னை, காஞ்சிபுரம், கோவை, மதுரை, திருச்சி, சேலம், தூத்துக்குடி–நெல்லை, திண்டுக்கல், விருதுநகர் மற்றும் திருவண்ணாமலை ஆகிய 10 மண்டலங்களில் பொறுப்பு வழக்கறிஞர்கள் குழுக்கள் நியமிக்கப்பட்டுள்ளன.

அரசியலமைப்புச் சட்டம் 19(1)(a) வழங்கும் கருத்துச் சுதந்திரத்தைப் பாதுகாப்பதும், முறைகேடான கைது மற்றும் வழக்குகளுக்கு எதிராக உடனடி சட்ட உதவி வழங்குவதும் இதன் முதன்மை நோக்கமாகும்.`,
      category: "legal-awareness",
      date: ist("2026-05-25T11:00:00"),
      location: "Anna Arivalayam, Chennai",
      locationTa: "அண்ணா அறிவாலயம், சென்னை",
      coverImage: "/images/dmk-press-meet.jpg",
      coverAlt: "DMK Legal Wing Press Briefing on Legal Helpline",
      status: "PUBLISHED",
      publishedAt: ist("2026-05-25T12:00:00"),
    },
    {
      slug: "seminar-on-criminal-codes-and-federal-jurisprudence",
      title: "Statewide Seminar on Bharatiya Nyaya Sanhita & Federal Powers",
      titleTa: "புதிய குற்றவியல் சட்டங்களும் மாநில உரிமைகளும் — மாநிலக் கருத்தரங்கம்",
      summary:
        "Comprehensive symposium analyzing constitutional challenges, police custody norms, and state legislative powers under the new criminal statutory enactments.",
      summaryTa:
        "புதிய குற்றவியல் சட்டங்கள், காவல் நடைமுறைகள் மற்றும் மாநில அரசின் அதிகார வரம்புகள் குறித்து வழக்கறிஞர்கள் பங்கேற்ற ஆழமான கருத்தரங்கம்.",
      body: `The DMK Legal Wing organised a specialised legal symposium on the practical, procedural, and constitutional ramifications of the newly implemented criminal laws (Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita, and Bharatiya Sakshya Adhiniyam).

The sessions were addressed by former High Court judges, public prosecutors, and leading criminal trial lawyers. Discussions focused on:
1. Expanded police custody provisions and safeguard mechanisms against custodial overreach.
2. The admissibility and forensic standards required for digital evidence under the new statutory framework.
3. Preserving federal autonomy in criminal law administration and police reforms.

A comprehensive analytical booklet was distributed to all district legal secretaries to aid bar members in daily practice.`,
      bodyTa: `புதிய குற்றவியல் சட்டங்களின் நடைமுறைச் சவால்கள் மற்றும் அரசியலமைப்புத் தாக்கங்கள் குறித்து திமுக சட்டத்துறை சார்பில் ஆய்வுக் கருத்தரங்கம் நடைபெற்றது.

முன்னாள் உயர் நீதிமன்ற நீதிபதிகள், மூத்த குற்றவியல் வழக்கறிஞர்கள் மற்றும் அரசு வழக்கறிஞர்கள் இதில் கலந்துகொண்டனர்:
1. காவல் துறை விசாரணை வரம்புகளும், மனித உரிமைப் பாதுகாப்புகளும்.
2. மின்னணு மற்றும் டிஜிட்டல் சாட்சியங்களின் சட்ட ஏற்புத்தன்மை.
3. குற்றவியல் நீதி அமைப்பில் மாநிலங்களின் உரிமைகளைப் பாதுகாத்தல்.

வழக்கறிஞர்களின் நீதிமன்றப் பணிகளுக்கு உதவும் வழிகாட்டி கையேடு அனைத்து மாவட்ட நிர்வாகிகளுக்கும் வழங்கப்பட்டது.`,
      category: "seminar",
      date: ist("2024-07-19T10:00:00"),
      location: "Kalaignar Arangam, Anna Arivalayam, Chennai",
      locationTa: "கலைஞர் அரங்கம், அண்ணா அறிவாலயம், சென்னை",
      coverImage: "/images/dmk-campaign-stalin.jpg",
      coverAlt: "Legal Wing Seminar in Session",
      status: "PUBLISHED",
      publishedAt: ist("2024-07-19T17:00:00"),
    },
    {
      slug: "constitutional-rights-awareness-drive-across-74-units",
      title: "Statewide Constitutional Rights & Citizen Legal Clinics Across 74 Units",
      titleTa: "74 மாவட்ட அலகுகளில் அரசியலமைப்பு உரிமைகள் & சட்ட விழிப்புணர்வு முகாம்கள்",
      summary:
        "Coordinated weekend citizen legal aid clinics held across all 74 party organisational districts in Tamil Nadu and Puducherry.",
      summaryTa:
        "தமிழ்நாடு மற்றும் புதுச்சேரியின் 74 மாவட்ட கழக அலகுகளிலும் பொதுமக்களுக்கான வார இறுதி இலவச சட்ட விழிப்புணர்வு முகாம்கள்.",
      body: `Across 74 district units in Tamil Nadu, Puducherry, and Karaikal, the DMK Legal Wing organised decentralised public legal clinics. Over 1,500 advocates participated to assist common citizens with:
- Right to Information (RTI) petitions on civic amenities and public entitlements.
- Guidance on land revenue records (Patta, Chitta) and registration compliance.
- Welfare benefits representation for unorganised workers and agrarian families.
- Protection mechanisms under special welfare statutes and constitutional fundamental rights.`,
      bodyTa: `தமிழ்நாடு, புதுச்சேரி, காரைக்கால் உள்ளிட்ட 74 கழக மாவட்டங்களிலும் திமுக சட்டத்துறை சார்பில் மக்கள் சட்ட உதவி முகாம்கள் நடத்தப்பட்டன. 1,500-க்கும் மேற்பட்ட வழக்கறிஞர்கள் பங்கேற்று பொதுமக்களுக்கு சட்ட வழிகாட்டல்களை வழங்கினர்:
- தகவல் அறியும் உரிமைச் சட்டம் (RTI) மூலம் தகவல்களைப் பெறுதல்.
- பட்டா, சிட்டா, பத்திரப்பதிவு தொடர்பான சட்டச் சந்தேகங்கள்.
- அமைப்புசாரா தொழிலாளர் நல வாரிய உதவிகளைப் பெறுவதற்கான விண்ணப்பங்கள்.
- அடிப்படை உரிமைகள் மற்றும் நலிந்த பிரிவினருக்கான சட்டப் பாதுகாப்புகள்.`,
      category: "public-initiative",
      date: ist("2026-09-03T09:00:00"),
      location: "All District Headquarters, Tamil Nadu & Puducherry",
      locationTa: "அனைத்து மாவட்டத் தலைநகரங்கள், தமிழ்நாடு & புதுச்சேரி",
      coverImage: "/images/dmk-four-leaders.jpg",
      coverAlt: "District Legal Clinic Launch",
      status: "PUBLISHED",
      publishedAt: ist("2026-09-03T18:00:00"),
    },
    {
      slug: "landmark-marina-memorial-high-court-proceedings",
      title: "High Court Milestone: The Marina Memorial Proceedings for Kalaignar",
      titleTa: "வரலாற்றுச் சிறப்புமிக்க மெரினா நினைவிட வழக்கு — சென்னை உயர் நீதிமன்றம்",
      summary:
        "The historic midnight and morning judicial proceedings before the Acting Chief Justice bench of the Madras High Court securing burial rights for Kalaignar M. Karunanidhi.",
      summaryTa:
        "முத்தமிழறிஞர் கலைஞருக்கு மெரினாவில் நினைவிடம் கோரி சென்னை உயர் நீதிமன்றத்தில் விடிய விடிய நடத்தப்பட்ட வரலாற்றுச் சிறப்புமிக்க வழக்கு.",
      body: `On the night of 7 August and the morning of 8 August 2018, the DMK Legal team led by Senior Advocate P. Wilson and supported by wing advocates appeared in an urgent sitting before the Division Bench headed by Acting Chief Justice Huluvadi G. Ramesh.

The court accepted the constitutional submissions that denying a burial site at the Anna Memorial complex was arbitrary and discriminatory, passing the historic verdict permitting the final resting place of former Chief Minister Kalaignar M. Karunanidhi on the Marina waterfront alongside Arignar Anna.`,
      bodyTa: `2018 ஆகஸ்ட் 7 இரவு மற்றும் 8 ஆம் தேதி காலையில், சென்னை உயர் நீதிமன்ற பொறுப்பு தலைமை நீதிபதி அமர்வில் மூத்த வழக்கறிஞர் பி. வில்சன் தலைமையில் திமுக சட்டத்துறை வழக்கறிஞர்கள் அவசர வழக்கை நடத்தினார்கள்.

அண்ணா நினைவிட வளாகத்தில் இடம் மறுக்கப்பட்டதை எதிர்த்து முன்வைக்கப்பட்ட வலுவான வாதங்களை ஏற்றுக் கொண்ட நீதிமன்றம், கலைஞர் மு. கருணாநிதி அவர்களின் நினைவிடத்தை மெரினா கடற்கரையில் அமைக்க வரலாற்றுச் சிறப்புமிக்க தீர்ப்பை வழங்கியது.`,
      category: "other",
      date: ist("2018-08-08T08:30:00"),
      location: "Madras High Court Principal Seat, Chennai",
      locationTa: "சென்னை உயர் நீதிமன்றம்",
      coverImage: "/images/dmk-slider-official.jpg",
      coverAlt: "Madras High Court Landmark Hearing",
      status: "PUBLISHED",
      publishedAt: ist("2018-08-08T14:00:00"),
    },
  ];

  for (const act of activities) {
    await prisma.activity.upsert({
      where: { slug: act.slug },
      update: act,
      create: act,
    });
    console.log(`✓ Activity: ${act.title}`);
  }

  // ==========================================
  // 2. NEWS (செய்திகள் & அறிவிப்புகள்)
  // ==========================================
  const news = [
    {
      slug: "conference-examines-one-nation-one-election",
      title: "Legal Wing Conference Rejects 'One Nation, One Election' as Blow to Federalism",
      titleTa: "மாநிலங்களின் உரிமைகளை முடக்கும் 'ஒரே நாடு ஒரே தேர்தல்' திட்டம்: சட்டத்துறை மாநாட்டில் கடும் எதிர்ப்பு",
      excerpt:
        "At the Legal Wing's 3rd State Conference, Kapil Sibal, S. Y. Quraishi and N. Ram questioned the Union government's simultaneous-elections proposal.",
      excerptTa:
        "சட்டத்துறையின் மூன்றாவது மாநில மாநாட்டில், 'ஒரே நாடு ஒரே தேர்தல்' திட்டம் இந்தியக் கூட்டாட்சிக்கு எதிரானது என கபில் சிபல், எஸ். ஒய். குரைஷி, என். ராம் ஆகியோர் எச்சரிக்கை விடுத்தனர்.",
      body: `The DMK Legal Wing's third state conference in Chennai concluded with a categorical rejection of the simultaneous elections proposal, terming it an assault on India's federal structure and multi-party democracy.

Senior Advocate **Kapil Sibal** stated: *"An Assembly elected for five years cannot be abbreviated to satisfy an arbitrary central calendar. Federalism is part of the basic structure of our Constitution, and democracy cannot be sacrificed for procedural convenience."*

Former Chief Election Commissioner **Dr. S. Y. Quraishi** pointed out that regular elections keep governments accountable to the electorate and dismissed assertions that administrative governance halts during polls.

Secretary of the Legal Wing **N. R. Elango** highlighted that the wing will publish a white paper addressing the legal and constitutional hazards of simultaneous polls.`,
      bodyTa: `சென்னையில் நடைபெற்ற திமுக சட்டத்துறையின் மூன்றாவது மாநில மாநாட்டில், ஒன்றிய அரசு முன்னெடுக்கும் 'ஒரே நாடு ஒரே தேர்தல்' திட்டம் கூட்டாட்சித் தத்துவத்தை அடியோடு தகர்க்கும் செயல் எனத் தீர்மானிக்கப்பட்டது.

மூத்த வழக்கறிஞர் **கபில் சிபல்** பேசுகையில்: *"ஐந்தாண்டு காலத்திற்கு மக்களால் தேர்ந்தெடுக்கப்பட்ட சட்டமன்றத்தை, மத்திய அரசின் விருப்பத்திற்கேற்ப கலைப்பது அரசியல் சாசன விரோதமானது. கூட்டாட்சி என்பது நமது அரசியலமைப்பின் பிரிக்க முடியாத அடிப்படை அம்சம்"* என்று தெரிவித்தார்.

முன்னாள் தலைமைத் தேர்தல் ஆணையர் **எஸ். ஒய். குரைஷி**, அடிக்கடி நடக்கும் தேர்தல்கள் மக்கள் பிரதிநிதிகளைப் பொறுப்புணர்வுடன் செயல்பட வைக்கின்றன என்று குறிப்பிட்டார்.

சட்டத்துறைச் செயலாளர் **என். ஆர். இளங்கோ**, இத்திட்டத்தின் சட்டரீதியான அபாயங்கள் குறித்து விரிவான ஆய்வறிக்கை வெளியிடப்படும் என அறிவித்தார்.`,
      category: "event",
      coverImage: "/images/dmk-legal-conference.jpg",
      coverAlt: "State Conference Plenary Session",
      featured: true,
      status: "PUBLISHED",
      publishedAt: ist("2025-01-18T14:00:00"),
    },
    {
      slug: "high-court-orders-review-of-library-procurement-probe",
      title: "High Court Orders Fortnightly Review of Library Book Procurement Probe on Legal Wing Petition",
      titleTa: "சட்டத்துறை மனு: நூலகக் கொள்முதல் விசாரணையை மேற்பார்வையிட உயர் நீதிமன்றம் உத்தரவு",
      excerpt:
        "Acting on a petition by Legal Wing Joint Secretary I. Paranthaman, the Madras High Court directed a senior IPS officer to review the vigilance investigation every two weeks.",
      excerptTa:
        "சட்டத்துறை இணைச் செயலாளர் ஐ. பரந்தாமன் தாக்கல் செய்த மனுவை விசாரித்த சென்னை உயர் நீதிமன்றம், லஞ்ச ஒழிப்பு விசாரணையை இரு வாரங்களுக்கு ஒருமுறை கண்காணிக்க உத்தரவிட்டது.",
      body: `On 25 November 2026, the Madras High Court issued decisive directions in a petition filed by Advocate I. Paranthaman, Joint Secretary of the DMK Legal Wing, regarding alleged irregularities in state library book procurement during the previous regime.

Justice V. Lakshminarayan directed that senior IPS officer G. Venkataraman supervise the ongoing Directorate of Vigilance and Anti-Corruption (DVAC) investigation and submit fortnightly progress reports.

The court instructed all relevant departments to furnish complete records, ensuring transparency in public procurement processes.`,
      bodyTa: `சென்னை உயர் நீதிமன்றத்தில் திமுக சட்டத்துறை இணைச் செயலாளர் வழக்கறிஞர் ஐ. பரந்தாமன் தொடர்ந்த வழக்கில் நீதிபதி வி. லட்சுமிநாராயணன் முக்கிய உத்தரவை பிறப்பித்தார்.

நூலக புத்தகக் கொள்முதலில் நிகழ்ந்த முறைகேடுகள் தொடர்பான லஞ்ச ஒழிப்புத் துறை விசாரணையை மூத்த ஐபிஎஸ் அதிகாரி ஜி. வெங்கடராமன் ஆய்வு செய்து, இரு வாரங்களுக்கு ஒருமுறை அறிக்கை தாக்கல் செய்ய நீதிமன்றம் உத்தரவிட்டது.

பொதுக் கொள்முதலில் வெளிப்படைத்தன்மையையும், முறைகேடுகள் மீதான கடுமையான சட்ட நடவடிக்கையையும் உறுதி செய்ய இத்தீர்ப்பு வழிவகுத்துள்ளது.`,
      category: "legal-update",
      coverImage: "/images/dmk-press-meet.jpg",
      coverAlt: "Legal Wing Advocate addressing Court matters",
      featured: false,
      status: "PUBLISHED",
      publishedAt: ist("2026-11-27T12:00:00"),
    },
    {
      slug: "dmk-party-organisational-districts-restructured-to-110",
      title: "DMK Organisational Districts Restructured to 110 Units: Legal Wing Expands Roster",
      titleTa: "கழக மாவட்டங்கள் 110 அலகுகளாக மறுசீரமைப்பு: சட்டத்துறை புதிய பொறுப்பாளர்கள் நியமனம்",
      excerpt:
        "DMK President M. K. Stalin restructured party districts from 77 to 110 units; the Legal Wing initiates decentralised advocate appointment across all units.",
      excerptTa:
        "திமுக தலைவர் மு. க. ஸ்டாலின் கழக மாவட்டங்களை 110 அலகுகளாக விரிவுபடுத்தியதைத் தொடர்ந்து, சட்டத்துறை நிர்வாகக் கட்டமைப்பு விரிவாக்கம் செய்யப்படுகிறது.",
      body: `Following the historic restructuring announced by DMK President M. K. Stalin expanding organisational districts from 77 to 110 units—ensuring focused representation of roughly one district unit per two Assembly constituencies—the DMK Legal Wing has commenced its administrative decentralisation.

Under the guidance of the state leadership, advocate panels and legal assistance secretaries are being designated for each of the 110 new units to provide immediate legal support to local office-bearers and the general public.`,
      bodyTa: `திமுக தலைவர் மு. க. ஸ்டாலின் அறிவித்த கழக மறுசீரமைப்பின்படி, 77 மாவட்டங்கள் 110 மாவட்டக் கழக அலகுகளாகப் பிரிக்கப்பட்டுள்ளன. இரண்டு சட்டமன்றத் தொகுதிகளுக்கு ஒரு மாவட்ட அமைப்பு என்ற அடிப்படையில் இது வடிவமைக்கப்பட்டுள்ளது.

இதனைத் தொடர்ந்து, 110 புதிய அலகுகளிலும் வழக்கறிஞர் அமைப்பாளர்கள் மற்றும் துணை அமைப்பாளர்களை நியமிக்கும் பணிகளை சட்டத்துறை தலைமை மேற்கொண்டு வருகிறது. இதன் மூலம் ஒவ்வொரு பகுதியிலும் பொதுமக்களுக்கு உடனடி சட்ட வழிகாட்டல் உறுதி செய்யப்படும்.`,
      category: "organisation",
      coverImage: "/images/dmk-campaign-stalin.jpg",
      coverAlt: "Party Organisational Expansion",
      featured: true,
      status: "PUBLISHED",
      publishedAt: ist("2026-08-28T10:00:00"),
    },
    {
      slug: "cadre-and-social-media-helpline-operational-statewide",
      title: "Intra-Party Legal Aid Network Operational Across Ten Strategic Hubs",
      titleTa: "பத்து மண்டலங்களில் தீவிரமாகச் செயல்படும் சட்ட உதவி மையம் — சட்டத்துறை அறிவிப்பு",
      excerpt:
        "Legal Wing establishes designated advocate rosters to protect citizens and cadres facing harassment for democratic speech.",
      excerptTa:
        "ஜனநாயக முறையில் கருத்துத் தெரிவிக்கும் குடிமக்களுக்கும் கழகத் தோழர்களுக்கும் பாதுகாப்பளிக்க 10 மண்டலங்களில் வழக்கறிஞர் குழுக்கள் தயார் நிலை.",
      body: `The legal helpline network established by the DMK Legal Wing has become fully operational across Tamil Nadu. Senior Advocate N. R. Elango confirmed that advocates across all regional hubs have been briefed to respond promptly to cases of unlawful detention, arbitrary questioning, or selective enforcement of cyber provisions against democratic dissent.`,
      bodyTa: `திமுக சட்டத்துறையால் அறிவிக்கப்பட்ட சட்ட உதவி மையம் தமிழ்நாடு முழுவதும் முழுவீச்சில் செயல்படத் தொடங்கியுள்ளது. சட்டவிரோதக் கைதுகள், தேவையின்றி தொடுக்கப்படும் வழக்குகள் ஆகியவற்றை சட்டரீதியாக முறியடிக்க அனைத்து மண்டலங்களிலும் வழக்கறிஞர்கள் தயாராக உள்ளனர் என்று சட்டத்துறைச் செயலாளர் என். ஆர். இளங்கோ தெரிவித்துள்ளார்.`,
      category: "announcement",
      coverImage: "/images/dmk-slider-official.jpg",
      coverAlt: "Legal Aid Announcement",
      featured: false,
      status: "PUBLISHED",
      publishedAt: ist("2026-05-25T15:00:00"),
    },
    {
      slug: "supreme-court-historic-ruling-on-governors-assent",
      title: "Supreme Court Clarifies Constitutional Limits on Gubernatorial Assent to Assembly Bills",
      titleTa: "சட்டமன்ற மசோதாக்களுக்கு ஒப்புதல்: ஆளுநரின் அதிகார வரம்புகளை உறுதிசெய்த உச்ச நீதிமன்றத் தீர்ப்பு",
      excerpt:
        "Landmark constitutional adjudication establishing that Governors cannot indefinitely withhold assent to legislation passed by elected state legislatures.",
      excerptTa:
        "மக்களால் தேர்ந்தெடுக்கப்பட்ட சட்டமன்றங்கள் நிறைவேற்றும் மசோதாக்களை ஆளுநர்கள் காலவரையின்றி நிறுத்தி வைக்க முடியாது என்ற வரலாற்றுச் சிறப்புமிக்க தீர்ப்பு.",
      body: `In a milestone constitutional case initiated by the State of Tamil Nadu, the Supreme Court of India reaffirmed the constitutional role of Governors under Article 200 of the Constitution.

The court reiterated that in a parliamentary democracy, the Governor acts on the aid and advice of the Council of Ministers, and constitutional machinery cannot be thwarted through indefinite inaction on duly enacted legislation.`,
      bodyTa: `தமிழ்நாடு அரசின் சார்பில் உச்ச நீதிமன்றத்தில் முன்னெடுக்கப்பட்ட வழக்கில், இந்திய அரசியலமைப்புச் சட்டம் பிரிவு 200-ன் கீழ் ஆளுநர்களின் கடமை மற்றும் அதிகார வரம்புகள் திட்டவட்டமாக வரையறுக்கப்பட்டன.

மக்களால் தேர்ந்தெடுக்கப்பட்ட சட்டமன்றத்தின் முடிவுகளை காலவரையின்றி முடக்கி வைக்க ஆளுநர்களுக்கு அதிகாரம் இல்லை என்றும், நாடாளுமன்ற ஜனநாயக நெறிமுறைகளே முதன்மையானவை என்றும் நீதிமன்றம் தெளிவுபடுத்தியது.`,
      category: "legal-update",
      coverImage: "/images/dmk-four-leaders.jpg",
      coverAlt: "Constitutional Bench Proceedings",
      featured: false,
      status: "PUBLISHED",
      publishedAt: ist("2025-04-08T16:00:00"),
    },
  ];

  for (const n of news) {
    await prisma.newsArticle.upsert({
      where: { slug: n.slug },
      update: n,
      create: n,
    });
    console.log(`✓ News: ${n.title}`);
  }

  // ==========================================
  // 3. RESOURCES (சட்ட ஆவணங்கள் & வெளியீடுகள்)
  // ==========================================
  const resources = [
    {
      title: "Official Directory of District Organisers (74 Units — Tamil Nadu & Puducherry)",
      titleTa: "மாவட்ட அமைப்பாளர்கள் அதிகாரப்பூர்வ பட்டியல் (74 அலகுகள் — தமிழ்நாடு & புதுச்சேரி)",
      description:
        "Official verified roster of all 74 District Organisers of the DMK Legal Wing across Tamil Nadu, Puducherry and Karaikal with administrative districts and approved contact numbers.",
      descriptionTa:
        "தமிழ்நாடு, புதுச்சேரி மற்றும் காரைக்கால் உள்ளிட்ட 74 கழக மாவட்டங்களின் சட்டத்துறை அமைப்பாளர்கள், நிர்வாக மாவட்டங்கள் மற்றும் தொடர்பு எண்களின் அதிகாரப்பூர்வப் பட்டியல்.",
      category: "legal-document",
      fileUrl: "/docs/district-organisers-directory-2026.pdf",
      fileName: "district-organisers-directory-2026.pdf",
      fileSize: 39559,
      publishedOn: ist("2026-11-20T00:00:00"),
      status: "PUBLISHED",
    },
    {
      title: "State Legal Wing Leadership & Office-Bearers Official Directory",
      titleTa: "சட்டத்துறை மாநில நிர்வாகிகள் அதிகாரப்பூர்வ பட்டியல் (தலைவர், செயலாளர், இணை & துணைச் செயலாளர்கள்)",
      description:
        "Official roster of the 25 State Office-Bearers of the DMK Legal Wing, including the President, Secretary, 9 Joint Secretaries, 5 Deputy Secretaries and 9 Headquarters Advocates.",
      descriptionTa:
        "திமுக சட்டத்துறையின் மாநில நிர்வாகிகள்: தலைவர், செயலாளர், 9 இணைச் செயலாளர்கள், 5 துணைச் செயலாளர்கள் மற்றும் 9 தலைமைக் கழக வழக்கறிஞர்கள் அடங்கிய அதிகாரப்பூர்வப் பட்டியல்.",
      category: "circular",
      fileUrl: "/docs/state-office-bearers-directory.pdf",
      fileName: "state-office-bearers-directory.pdf",
      fileSize: 152117,
      publishedOn: ist("2026-11-20T00:00:00"),
      status: "PUBLISHED",
    },
    {
      title: "DMK Legal Wing — Governance, Architecture & Regulatory Framework",
      titleTa: "திமுக சட்டத்துறை — நிர்வாக வழிகாட்டி மற்றும் அமைப்புக் கொள்கை கையேடு",
      description:
        "Comprehensive architectural and governance reference document outlining wing objectives, data compliance under DPDP, advocate network guidelines, and institutional standards.",
      descriptionTa:
        "சட்டத்துறையின் குறிக்கோள்கள், டிஜிட்டல் தரவுப் பாதுகாப்பு விதிகள், வழக்கறிஞர்கள் நெறிமுறைகள் மற்றும் நிறுவனக் கட்டமைப்பு குறித்த விரிவான கையேடு.",
      category: "publication",
      fileUrl: "/docs/dmk-legal-wing-governance-handbook.pdf",
      fileName: "dmk-legal-wing-governance-handbook.pdf",
      fileSize: 301273,
      publishedOn: ist("2026-11-22T00:00:00"),
      status: "PUBLISHED",
    },
    {
      title: "Know Your Rights: Constitutional Safeguards Under Article 22 & Legal Aid Guidelines",
      titleTa: "உங்கள் உரிமைகளை அறியுங்கள்: இந்திய அரசியலமைப்பு பிரிவு 22 மற்றும் இலவச சட்ட உதவி வழிகாட்டி",
      description:
        "Plain-language legal handbook covering Article 22 safeguards against arbitrary arrest, bail provisions, FIR copy rights, and National Legal Services Authority (NALSA) 15100 assistance.",
      descriptionTa:
        "கைது செய்யப்படுவதற்கான காரணத்தை அறிதல், 24 மணி நேரத்திற்குள் நீதிமன்றத்தில் ஆஜர்படுத்துதல், வழக்கறிஞர் உதவி மற்றும் NALSA 15100 உதவி எண் குறித்த மக்கள் வழிகாட்டி.",
      category: "publication",
      fileUrl: "/docs/know-your-rights-constitutional-safeguards.pdf",
      fileName: "know-your-rights-constitutional-safeguards.pdf",
      fileSize: 1296,
      publishedOn: ist("2026-11-26T00:00:00"),
      status: "PUBLISHED",
    },
    {
      title: "Madras High Court Order on Library Procurement Vigilance Review (WP No. 2940/2026)",
      titleTa: "நூலகக் கொள்முதல் விசாரணை குறித்த சென்னை உயர் நீதிமன்ற உத்தரவு (நீதிபதி வி. லட்சுமிநாராயணன்)",
      description:
        "Judicial directions passed in petition filed by Legal Wing Joint Secretary I. Paranthaman appointing senior IPS supervision for the ongoing vigilance probe.",
      descriptionTa:
        "திமுக சட்டத்துறை இணைச் செயலாளர் ஐ. பரந்தாமன் தாக்கல் செய்த வழக்கில் சென்னை உயர் நீதிமன்றம் பிறப்பித்த உத்தரவின் சான்றளிக்கப்பட்ட நகல்.",
      category: "order",
      fileUrl: "/docs/madras-high-court-library-procurement-order-nov-2026.pdf",
      fileName: "madras-high-court-library-procurement-order-nov-2026.pdf",
      fileSize: 1244,
      publishedOn: ist("2026-11-25T00:00:00"),
      status: "PUBLISHED",
    },
    {
      title: "Resolutions of the Third State Conference of the DMK Legal Wing (Jan 2025)",
      titleTa: "திமுக சட்டத்துறையின் மூன்றாவது மாநில மாநாட்டுத் தீர்மானங்கள் (ஜனவரி 2025)",
      description:
        "Full text of resolutions adopted at the Third State Conference in Chennai on federalism, rejection of simultaneous elections, and public legal clinic expansions.",
      descriptionTa:
        "கூட்டாட்சிப் பாதுகாப்பு, ஒரே நாடு ஒரே தேர்தல் திட்ட எதிர்ப்பு மற்றும் எளிய மக்களுக்கான சட்ட உதவி மையம் குறித்து 3வது மாநில மாநாட்டில் நிறைவேற்றப்பட்ட தீர்மானங்கள்.",
      category: "circular",
      fileUrl: "/docs/third-state-conference-resolutions-jan-2025.pdf",
      fileName: "third-state-conference-resolutions-jan-2025.pdf",
      fileSize: 1236,
      publishedOn: ist("2025-01-18T00:00:00"),
      status: "PUBLISHED",
    },
  ];

  // Clear existing resources to avoid duplicates or upsert
  await prisma.resource.deleteMany({});
  for (const r of resources) {
    await prisma.resource.create({ data: r });
    console.log(`✓ Resource: ${r.title}`);
  }

  // ==========================================
  // 4. GALLERY (புகைப்படக் காப்பகம்)
  // ==========================================
  const albums = [
    {
      slug: "third-state-conference-2025",
      title: "Third State Conference — Chennai 2025",
      titleTa: "மூன்றாவது மாநில மாநாடு — சென்னை 2025",
      description:
        "Photographs from the Third State Conference of the DMK Legal Wing held at St George's Anglo-Indian Higher Secondary School, Chennai.",
      category: "conferences",
      eventDate: ist("2025-01-18T00:00:00"),
      status: "PUBLISHED",
      sortOrder: 0,
      photos: [
        {
          url: "/images/dmk-legal-conference.jpg",
          caption: "Inaugural session of the Third State Conference with Kapil Sibal, S.Y. Quraishi, N. Ram, Duraimurugan, and N.R. Elango",
          captionTa: "மாநில மாநாட்டின் தொடக்க அமர்வு: கபில் சிபல், எஸ். ஒய். குரைஷி, என். ராம், துரைமுருகன் மற்றும் என். ஆர். இளங்கோ",
          sortOrder: 0,
          published: true,
        },
        {
          url: "/images/dmk-slider-official.jpg",
          caption: "Conference auditorium with delegates and advocates from across all district units",
          captionTa: "அனைத்து மாவட்டங்களிலிருந்தும் பங்கேற்ற வழக்கறிஞர் பிரதிநிதிகள்",
          sortOrder: 1,
          published: true,
        },
        {
          url: "/images/dmk-press-meet.jpg",
          caption: "Senior leadership addressing the press on the resolutions adopted against One Nation, One Election",
          captionTa: "ஒரே நாடு ஒரே தேர்தல் தீர்மானங்கள் குறித்து செய்தியாளர்களிடம் விளக்கும் சட்டத்துறைத் தலைமை",
          sortOrder: 2,
          published: true,
        },
      ],
    },
    {
      slug: "leadership-and-lineage",
      title: "Leadership and the Dravidian Lineage",
      titleTa: "தலைமையும் திராவிட இயக்க மரபும்",
      description: "Portraits of the historic leaders of the Dravidian self-respect movement and the Legal Wing.",
      category: "archive",
      eventDate: ist("2026-01-01T00:00:00"),
      status: "PUBLISHED",
      sortOrder: 1,
      photos: [
        {
          url: "/images/dmk-four-leaders.jpg",
          caption: "Thanthai Periyar, Arignar Anna, Kalaignar Karunanidhi and Murasoli Maran",
          captionTa: "தந்தை பெரியார், பேரறிஞர் அண்ணா, முத்தமிழறிஞர் கலைஞர், முரசொலி மாறன்",
          sortOrder: 0,
          published: true,
        },
        {
          url: "/images/portraits/thanthai-periyar.png",
          caption: "Thanthai Periyar E. V. Ramasamy (1879 – 1973) — The Father of the Self-Respect Movement",
          captionTa: "தந்தை பெரியார் ஈ. வெ. இராமசாமி (1879 – 1973) — சுயமரியாதை இயக்கத்தின் தந்தை",
          sortOrder: 1,
          published: true,
        },
        {
          url: "/images/portraits/arignar-anna.png",
          caption: "Arignar Anna C. N. Annadurai (1909 – 1969) — Founder of the DMK & Former Chief Minister",
          captionTa: "பேரறிஞர் அண்ணா சி. என். அண்ணாதுரை (1909 – 1969) — கழக நிறுவனர் & முன்னாள் முதலமைச்சர்",
          sortOrder: 2,
          published: true,
        },
        {
          url: "/images/portraits/kalaignar-karunanidhi.png",
          caption: "Kalaignar M. Karunanidhi (1924 – 2018) — Architect of Modern Tamil Nadu & Five-Time Chief Minister",
          captionTa: "முத்தமிழறிஞர் கலைஞர் மு. கருணாநிதி (1924 – 2018) — நவீன தமிழ்நாட்டின் சிற்பி",
          sortOrder: 3,
          published: true,
        },
        {
          url: "/images/portraits/mk-stalin.png",
          caption: "M. K. Stalin — President of the Dravida Munnetra Kazhagam & Chief Minister of Tamil Nadu",
          captionTa: "மு. க. ஸ்டாலின் — திராவிட முன்னேற்றக் கழகத் தலைவர் & தமிழ்நாடு முதலமைச்சர்",
          sortOrder: 4,
          published: true,
        },
        {
          url: "/images/portraits/n-r-elango.webp",
          caption: "N. R. Elango — Senior Advocate, Member of Parliament & Secretary, DMK Legal Wing",
          captionTa: "என். ஆர். இளங்கோ — மூத்த வழக்கறிஞர், நாடாளுமன்ற உறுப்பினர் & செயலாளர், திமுக சட்டத்துறை",
          sortOrder: 5,
          published: true,
        },
        {
          url: "/images/portraits/r-viduthalai.png",
          caption: "R. Viduthalai — Senior Advocate, Former Advocate General & President, DMK Legal Wing",
          captionTa: "ஆர். விடுதலை — மூத்த வழக்கறிஞர், முன்னாள் தலைமை வழக்கறிஞர் & தலைவர், திமுக சட்டத்துறை",
          sortOrder: 6,
          published: true,
        },
      ],
    },
    {
      slug: "legal-outreach-and-cadre-support",
      title: "Legal Outreach & Rights Protection Initiatives",
      titleTa: "சட்ட விழிப்புணர்வு & தோழர்கள் பாதுகாப்பு முன்னெடுப்புகள்",
      description: "Visual documentation of advocate meetings, legal assistance camps, and press briefings across Tamil Nadu.",
      category: "events",
      eventDate: ist("2026-05-25T00:00:00"),
      status: "PUBLISHED",
      sortOrder: 2,
      photos: [
        {
          url: "/images/dmk-press-meet.jpg",
          caption: "Announcement of the 10-zone legal helpline by N. R. Elango and R. S. Bharathi at party headquarters",
          captionTa: "கழகத் தலைமை அலுவலகத்தில் 10 மண்டல சட்ட உதவி மையம் குறித்து செய்தியாளர் சந்திப்பு",
          sortOrder: 0,
          published: true,
        },
        {
          url: "/images/dmk-campaign-stalin.jpg",
          caption: "Party leadership addressing advocates and workers during democratic rights conferences",
          captionTa: "ஜனநாயக உரிமைகள் மாநாட்டில் வழக்கறிஞர்கள் மற்றும் தொண்டர்களிடையே கழகத் தலைமை",
          sortOrder: 1,
          published: true,
        },
        {
          url: "/images/dmk-flag-sun.jpg",
          caption: "The rising sun and party colours at state legal conventions",
          captionTa: "சட்டத்துறை மாநில மாநாட்டில் உதயசூரியன் சின்னம்",
          sortOrder: 2,
          published: true,
        },
      ],
    },
  ];

  for (const alb of albums) {
    const existing = await prisma.galleryAlbum.findUnique({ where: { slug: alb.slug } });
    if (existing) {
      await prisma.galleryPhoto.deleteMany({ where: { albumId: existing.id } });
      await prisma.galleryAlbum.update({
        where: { id: existing.id },
        data: {
          title: alb.title,
          titleTa: alb.titleTa,
          description: alb.description,
          category: alb.category,
          eventDate: alb.eventDate,
          status: alb.status,
          sortOrder: alb.sortOrder,
          photos: {
            create: alb.photos,
          },
        },
      });
    } else {
      await prisma.galleryAlbum.create({
        data: {
          slug: alb.slug,
          title: alb.title,
          titleTa: alb.titleTa,
          description: alb.description,
          category: alb.category,
          eventDate: alb.eventDate,
          status: alb.status,
          sortOrder: alb.sortOrder,
          photos: {
            create: alb.photos,
          },
        },
      });
    }
    console.log(`✓ Gallery Album: ${alb.title}`);
  }

  console.log("Real content seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
