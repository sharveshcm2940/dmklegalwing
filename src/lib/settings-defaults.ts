// Default website settings. Every value is editable in /admin/settings.
// Text here is deliberately restrained: it restates only what the supplied documents
// and brief establish. Administrators should replace it with approved official wording.

export const defaultSettings = {
  site: {
    nameEn: "DMK Legal Wing",
    nameTa: "திமுக சட்டத்துறை",
    fullNameEn: "Dravida Munnetra Kazhagam · Legal Wing",
    fullNameTa: "திராவிட முன்னேற்றக் கழகம் · சட்டத்துறை",
    logo: "/images/logo.png",
    defaultLang: "en" as "en" | "ta",
    tamilEnabled: true,
    seoDescriptionEn:
      "Official website of the Legal Wing of the Dravida Munnetra Kazhagam — leadership, district organisers, activities, news and legal resources.",
    seoDescriptionTa:
      "திராவிட முன்னேற்றக் கழக சட்டத்துறையின் அதிகாரப்பூர்வ இணையதளம் — நிர்வாகிகள், மாவட்ட அமைப்பாளர்கள், செயல்பாடுகள், செய்திகள் மற்றும் சட்ட ஆவணங்கள்.",
  },
  hero: {
    kickerEn: "Dravida Munnetra Kazhagam · Legal Wing",
    kickerTa: "திராவிட முன்னேற்றக் கழகம் · சட்டத்துறை",
    headlineEn: "Justice, Equality & Social Responsibility",
    headlineTa: "நீதி, சமத்துவம், சமூகப் பொறுப்பு",
    introEn:
      "Committed to legal awareness, institutional responsibility and the advancement of constitutional values.",
    introTa:
      "சட்ட விழிப்புணர்வு, நிறுவனப் பொறுப்பு, அரசமைப்புச் சட்ட விழுமியங்களின் முன்னேற்றம் ஆகியவற்றுக்கு உறுதிபூண்டுள்ளோம்.",
    primaryLabelEn: "Explore Our Legal Wing",
    primaryLabelTa: "சட்டத்துறையை அறிக",
    primaryHref: "/about",
    secondaryLabelEn: "Latest Activities",
    secondaryLabelTa: "சமீபத்திய செயல்பாடுகள்",
    secondaryHref: "/activities",
  },
  announcement: {
    enabled: true,
    items: [
      {
        textEn: "The district organiser directory for Tamil Nadu, Puducherry and Karaikal is now online.",
        textTa: "தமிழ்நாடு, புதுச்சேரி, காரைக்கால் மாவட்ட அமைப்பாளர்கள் பட்டியல் இப்போது இணையத்தில்.",
        href: "/district-organisers",
      },
    ] as { textEn: string; textTa: string; href: string }[],
  },
  about: {
    overviewEn:
      "The Legal Wing — Sattaththurai — is the Dravida Munnetra Kazhagam's body of advocates. It brings together lawyers who share the movement's commitment to social justice, and places their professional skill at the service of the party and the people. At the state level the Wing is led by its President and Secretary, supported by nine Joint Secretaries, five Deputy Secretaries and nine Headquarters Advocates, with district organisers in 72 units across Tamil Nadu and in Puducherry and Karaikal.",
    overviewTa:
      "சட்டத்துறை, திராவிட முன்னேற்றக் கழகத்தின் வழக்கறிஞர் அமைப்பாகும். சமூக நீதிக் கொள்கையில் உறுதிகொண்ட வழக்கறிஞர்களை ஒன்றிணைத்து, அவர்களின் சட்ட அறிவையும் தொழில்திறனையும் கழகத்திற்கும் மக்களுக்கும் பயன்படச் செய்கிறது. மாநில அளவில் சட்டத்துறை தலைவர், செயலாளர் தலைமையில், ஒன்பது இணைச் செயலாளர்கள், ஐந்து துணைச் செயலாளர்கள், ஒன்பது தலைமைக் கழக வழக்கறிஞர்கள் ஆகியோருடன், தமிழ்நாட்டின் 72 மாவட்ட அமைப்புகளிலும் புதுச்சேரி, காரைக்காலிலும் மாவட்ட அமைப்பாளர்கள் செயல்படுகின்றனர்.",
    purposeEn:
      "Committed to legal awareness, institutional responsibility and the advancement of constitutional values.",
    purposeTa:
      "சட்ட விழிப்புணர்வு, நிறுவனப் பொறுப்பு, அரசமைப்புச் சட்ட விழுமியங்களின் முன்னேற்றம் ஆகியவற்றுக்கு உறுதிபூண்டுள்ளோம்.",
    identityEn:
      "The Dravidian movement has always treated law as an instrument of dignity — a way of securing equality for those long denied it. The Legal Wing carries that conviction into courtrooms, public forums and communities, upholding self-respect, social justice and the values of the Constitution of India.",
    identityTa:
      "சட்டத்தை மானுட மாண்பைக் காக்கும் கருவியாகவே திராவிட இயக்கம் எப்போதும் கண்டு வந்திருக்கிறது — நெடுங்காலம் மறுக்கப்பட்டவர்களுக்குச் சமத்துவத்தைப் பெற்றுத்தரும் வழியாக. அந்த உறுதிப்பாட்டை நீதிமன்றங்களிலும் பொது மேடைகளிலும் மக்களிடையேயும் முன்னெடுத்து, சுயமரியாதை, சமூக நீதி, இந்திய அரசமைப்புச் சட்ட விழுமியங்களைச் சட்டத்துறை காக்கிறது.",
    activitiesEn:
      "Legal awareness programmes and camps, state and regional legal conferences, meetings of advocates, seminars on constitutional and current legal questions, and organisational meetings of the Wing's district units.",
    activitiesTa:
      "சட்ட விழிப்புணர்வு நிகழ்ச்சிகள் மற்றும் முகாம்கள், மாநில மற்றும் மண்டல சட்ட மாநாடுகள், வழக்கறிஞர் கூட்டங்கள், அரசமைப்பு மற்றும் நடப்புச் சட்டச் சிக்கல்கள் குறித்த கருத்தரங்குகள், மாவட்ட அமைப்புகளின் அமைப்புக் கூட்டங்கள்.",
    responsibilitiesEn:
      "Supporting the party in legal matters and election-related proceedings, coordinating advocates across the districts, speaking up on legal questions that affect the public, and taking constitutional awareness to the people.",
    responsibilitiesTa:
      "சட்ட விவகாரங்களிலும் தேர்தல் தொடர்பான நடவடிக்கைகளிலும் கழகத்திற்குத் துணை நிற்றல், மாவட்டங்கள் தோறும் வழக்கறிஞர்களை ஒருங்கிணைத்தல், மக்களைப் பாதிக்கும் சட்டச் சிக்கல்களில் குரல் கொடுத்தல், அரசமைப்பு விழிப்புணர்வை மக்களிடம் கொண்டு சேர்த்தல்.",
    historyEn:
      "The Dravida Munnetra Kazhagam was founded by Arignar C. N. Annadurai on 17 September 1949 in Chennai, carrying forward the Self-Respect Movement begun by Thanthai Periyar in 1925. Under Kalaignar M. Karunanidhi, who led the party for nearly five decades, and today under M. K. Stalin, the Kazhagam has championed social justice, reservation, Tamil language rights and the rights of the states — often through constitutional and legal means. The Legal Wing serves that tradition.",
    historyTa:
      "தந்தை பெரியார் 1925-இல் தொடங்கிய சுயமரியாதை இயக்கத்தின் தொடர்ச்சியாக, 1949 செப்டம்பர் 17 அன்று சென்னையில் பேரறிஞர் அண்ணா அவர்களால் திராவிட முன்னேற்றக் கழகம் தொடங்கப்பட்டது. ஏறத்தாழ ஐம்பது ஆண்டுகள் கழகத்தை வழிநடத்திய கலைஞர் மு. கருணாநிதி அவர்களின் காலத்திலும், இன்று தலைவர் மு. க. ஸ்டாலின் அவர்களின் தலைமையிலும், சமூக நீதி, இட ஒதுக்கீடு, தமிழ் மொழி உரிமை, மாநில உரிமைகள் ஆகியவற்றுக்காக அரசமைப்பு மற்றும் சட்ட வழிகளிலும் கழகம் தொடர்ந்து குரல் கொடுத்து வருகிறது. அந்த மரபிற்குச் சட்டத்துறை பணியாற்றுகிறது.",
    objectivesEn:
      "Promote awareness of constitutional rights, legal remedies and the institutions that protect them\nUphold social justice, equality and the rule of law in public life\nCoordinate and support the work of advocates in every district unit\nAssist the party in its legal, electoral and institutional responsibilities\nTake legal awareness to students, workers, women and rural communities\nEncourage young advocates to serve the public in the spirit of the Dravidian movement",
    objectivesTa:
      "அரசமைப்பு உரிமைகள், சட்டத் தீர்வுகள், அவற்றைக் காக்கும் அமைப்புகள் குறித்த விழிப்புணர்வை வளர்த்தல்\nபொது வாழ்வில் சமூக நீதி, சமத்துவம், சட்டத்தின் ஆட்சி ஆகியவற்றைக் காத்தல்\nஒவ்வொரு மாவட்ட அமைப்பிலும் வழக்கறிஞர்களின் பணிகளை ஒருங்கிணைத்து ஆதரித்தல்\nகழகத்தின் சட்ட, தேர்தல் மற்றும் நிறுவனப் பொறுப்புகளுக்குத் துணை நிற்றல்\nமாணவர்கள், தொழிலாளர்கள், பெண்கள், கிராமப்புற மக்களிடம் சட்ட விழிப்புணர்வைக் கொண்டு சேர்த்தல்\nதிராவிட இயக்க உணர்வோடு மக்கள் பணியாற்ற இளம் வழக்கறிஞர்களை ஊக்குவித்தல்",
    awarenessEn:
      "Through its district organisers, the Wing takes legal awareness to communities across Tamil Nadu and Puducherry — explaining fundamental rights, how to obtain free legal aid, and the remedies open to every citizen. Programmes are announced and reported on the Activities page.",
    awarenessTa:
      "மாவட்ட அமைப்பாளர்கள் வழியாக, தமிழ்நாடு மற்றும் புதுச்சேரி முழுவதும் மக்களிடம் சட்ட விழிப்புணர்வைச் சட்டத்துறை கொண்டு செல்கிறது — அடிப்படை உரிமைகள், இலவச சட்ட உதவி பெறும் வழிகள், ஒவ்வொரு குடிமகனுக்கும் கிடைக்கும் சட்டத் தீர்வுகள் ஆகியவற்றை விளக்குகிறது. நிகழ்ச்சிகள் செயல்பாடுகள் பக்கத்தில் அறிவிக்கப்பட்டு வெளியிடப்படும்.",
  },
  contact: {
    addressEn: "",
    addressTa: "",
    phone: "",
    email: "",
    hoursEn: "",
    hoursTa: "",
    mapEmbedUrl: "",
    categories: [
      "General enquiry",
      "Legal awareness programme",
      "Media",
      "District organisation",
      "Website feedback",
    ],
  },
  social: { facebook: "", x: "", instagram: "", youtube: "" },
  footer: {
    blurbEn: "The Legal Wing of the Dravida Munnetra Kazhagam.",
    blurbTa: "திராவிட முன்னேற்றக் கழக சட்டத்துறை.",
    copyrightEn: "Dravida Munnetra Kazhagam — Legal Wing. All rights reserved.",
    copyrightTa: "திராவிட முன்னேற்றக் கழகம் — சட்டத்துறை. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  },
};

export type Settings = typeof defaultSettings;
export type SettingKey = keyof Settings;
