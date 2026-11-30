// Content drawn from published press reports and the supplied photographs.
// Every item names its sources. Safe to re-run: existing slugs are skipped.
// Run: npx tsx prisma/sourced-content.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const ist = (s: string) => new Date(`${s}+05:30`);

const SOURCES_CONFERENCE = `## Sources

- [DMK legal wing conference discusses 'One nation, one election'](https://www.dtnext.in/news/tamilnadu/dmk-legal-wing-conference-discusses-one-nation-one-election-819702) — DT Next / PTI, 18 January 2025
- [DMK Legal Wing Conference: Sibal, Quraishi, Ram reject 'One Nation, One Election'](https://www.etvbharat.com/en/!bharat/dmk-legal-wing-conference-sibal-quraishi-ram-reject-one-nation-one-election-pushed-by-the-bjp-govt-enn25011801443) — ETV Bharat, 18 January 2025`;

async function main() {
  const admin = await prisma.user.findFirst({ where: { role: "SUPER_ADMIN" } });
  const log: string[] = [];

  // ---------- Activity ----------
  if (!(await prisma.activity.findUnique({ where: { slug: "third-state-conference-2025" } }))) {
    await prisma.activity.create({
      data: {
        slug: "third-state-conference-2025",
        title: "Third State Conference of the DMK Legal Wing",
        titleTa: "திமுக சட்டத்துறையின் மூன்றாவது மாநில மாநாடு",
        summary:
          "The Legal Wing's third state conference in Chennai brought jurists, a former Chief Election Commissioner and senior journalists together to examine 'One Nation, One Election' and the Dravidian model of economic transformation.",
        summaryTa:
          "சென்னையில் நடைபெற்ற சட்டத்துறையின் மூன்றாவது மாநில மாநாட்டில், 'ஒரே நாடு ஒரே தேர்தல்' திட்டம் மற்றும் திராவிடப் பொருளாதார மாற்றம் குறித்து மூத்த வழக்கறிஞர்கள், முன்னாள் தலைமைத் தேர்தல் ஆணையர், மூத்த பத்திரிகையாளர்கள் விவாதித்தனர்.",
        body: `The DMK Legal Wing held its third state conference in Chennai on Saturday, 18 January 2025, at St George's Anglo-Indian School. The conference was inaugurated by the party's General Secretary, Duraimurugan.

## One Nation, One Election

The principal session examined the Union government's "One Nation, One Election" proposal. The panel brought together senior advocate Kapil Sibal, former Chief Election Commissioner S. Y. Quraishi and senior journalist N. Ram. As reported, the panellists argued that the proposal would not serve the interests of the states and would weaken federalism.

## Dravidam and economic transformation

A second session took up the Dravidian movement's ideology and its bearing on economic transformation.

Party President M. K. Stalin was scheduled to address the conference in the evening.

${SOURCES_CONFERENCE}`,
        bodyTa: `திமுக சட்டத்துறையின் மூன்றாவது மாநில மாநாடு 2025 ஜனவரி 18, சனிக்கிழமை அன்று சென்னை செயின்ட் ஜார்ஜ் ஆங்கிலோ இந்தியன் பள்ளியில் நடைபெற்றது. கழகப் பொதுச் செயலாளர் துரைமுருகன் மாநாட்டைத் தொடங்கி வைத்தார்.

## ஒரே நாடு ஒரே தேர்தல்

ஒன்றிய அரசின் 'ஒரே நாடு ஒரே தேர்தல்' திட்டம் குறித்த முதன்மை அமர்வில் மூத்த வழக்கறிஞர் கபில் சிபல், முன்னாள் தலைமைத் தேர்தல் ஆணையர் எஸ். ஒய். குரைஷி, மூத்த பத்திரிகையாளர் என். ராம் ஆகியோர் பங்கேற்றனர். இத்திட்டம் மாநிலங்களின் நலனுக்கு உதவாது, கூட்டாட்சியை வலுவிழக்கச் செய்யும் என அவர்கள் கருத்துத் தெரிவித்ததாகச் செய்திகள் தெரிவிக்கின்றன.

## திராவிடமும் பொருளாதார மாற்றமும்

திராவிட இயக்கக் கொள்கையும் பொருளாதார மாற்றத்தில் அதன் பங்கும் குறித்து இரண்டாவது அமர்வு நடைபெற்றது.

மாலையில் கழகத் தலைவர் மு. க. ஸ்டாலின் மாநாட்டில் உரையாற்றுவார் என அறிவிக்கப்பட்டிருந்தது.

${SOURCES_CONFERENCE}`,
        category: "conference",
        date: ist("2025-01-18T00:00:00"),
        location: "St George's Anglo-Indian School, Chennai",
        locationTa: "செயின்ட் ஜார்ஜ் ஆங்கிலோ இந்தியன் பள்ளி, சென்னை",
        status: "PUBLISHED",
        publishedAt: ist("2025-01-18T18:00:00"),
      },
    });
    log.push("activity: third-state-conference-2025");
  }

  // ---------- News ----------
  if (!(await prisma.newsArticle.findUnique({ where: { slug: "conference-examines-one-nation-one-election" } }))) {
    await prisma.newsArticle.create({
      data: {
        slug: "conference-examines-one-nation-one-election",
        title: "Legal Wing conference examines 'One Nation, One Election'",
        titleTa: "'ஒரே நாடு ஒரே தேர்தல்' குறித்து சட்டத்துறை மாநாட்டில் விவாதம்",
        excerpt:
          "At the Legal Wing's third state conference, Kapil Sibal, S. Y. Quraishi and N. Ram questioned the Union government's simultaneous-elections proposal.",
        excerptTa: "சட்டத்துறையின் மூன்றாவது மாநில மாநாட்டில், ஒரே நேரத் தேர்தல் திட்டம் குறித்து கபில் சிபல், எஸ். ஒய். குரைஷி, என். ராம் கேள்வி எழுப்பினர்.",
        body: `The DMK Legal Wing's third state conference, held in Chennai on 18 January 2025, opened with a panel on the Union government's proposal for simultaneous elections to Parliament and the state legislatures.

## What the panel said

- **Kapil Sibal**, senior advocate, argued that the proposal would damage federalism and the basic structure of the states, and that an Assembly elected for a five-year term cannot be cut short to fit a national calendar. He described the proposal as fundamentally flawed.
- **S. Y. Quraishi**, former Chief Election Commissioner, rejected the argument that the model code of conduct paralyses governance, noting that it only restricts the announcement of new schemes, and observed that the proposal does nothing to curb election spending by political parties.
- **N. Ram**, senior journalist, also addressed the session.

N. R. Elango said this was the first seminar organised by a political party on the subject since the Union government announced the proposal.

The conference also held a session on Dravidian ideology and economic transformation. It was inaugurated by party General Secretary Duraimurugan.

${SOURCES_CONFERENCE}
- [DMK Legal Wing's meet to discuss ONOP](https://www.magzter.com/stories/newspaper/The-New-Indian-Express-Chennai/DMK-LEGAL-WINGS-MEET-TO-DISCUSS-ONOP) — The New Indian Express`,
        category: "event",
        featured: true,
        status: "PUBLISHED",
        publishedAt: ist("2025-01-18T14:00:00"),
      },
    });
    log.push("news: conference-examines-one-nation-one-election");
  }

  if (!(await prisma.newsArticle.findUnique({ where: { slug: "high-court-orders-review-of-library-procurement-probe" } }))) {
    await prisma.newsArticle.create({
      data: {
        slug: "high-court-orders-review-of-library-procurement-probe",
        title: "High Court orders periodic review of library procurement probe on Legal Wing petition",
        titleTa: "சட்டத்துறை மனு: நூலகக் கொள்முதல் விசாரணையை மேற்பார்வையிட உயர் நீதிமன்றம் உத்தரவு",
        excerpt:
          "Acting on a petition by Legal Wing Joint Secretary I. Paranthaman, the Madras High Court has asked a senior IPS officer to review the vigilance investigation and report every fortnight.",
        excerptTa:
          "சட்டத்துறை இணைச் செயலாளர் ஐ. பரந்தாமன் தாக்கல் செய்த மனுவின் அடிப்படையில், லஞ்ச ஒழிப்புத் துறை விசாரணையை ஆய்வு செய்து இரு வாரங்களுக்கு ஒருமுறை அறிக்கை அளிக்க மூத்த ஐபிஎஸ் அதிகாரிக்கு சென்னை உயர் நீதிமன்றம் உத்தரவிட்டுள்ளது.",
        body: `On 25 November 2026, Justice V. Lakshminarayan of the Madras High Court passed directions in a petition filed by I. Paranthaman, Joint Secretary of the DMK Legal Wing, seeking action over alleged irregularities in the procurement of books for the state's libraries.

## The court's directions

- G. Venkataraman, a 1994-batch IPS officer currently serving as Director of Fire and Rescue Services, is to examine the investigation into the procurement and submit periodic status reports, the first within two weeks.
- The Director of the Directorate of Vigilance and Anti-Corruption (DVAC) is to extend full cooperation.
- The officer may suggest measures to the DVAC investigating officer, without replacing the DVAC's own chain of command.

The matter has been adjourned for further hearing.

## Source

- [Tamil Nadu library scam: Madras High Court assigns IPS officer G Venkataraman to review probe](https://indianmasterminds.com/news/tamil-nadu-library-scam-ips-officer-g-venkataraman-253676/) — Indian Masterminds, 27 November 2026`,
        category: "legal-update",
        status: "PUBLISHED",
        publishedAt: ist("2026-11-27T12:00:00"),
      },
    });
    log.push("news: high-court-orders-review-of-library-procurement-probe");
  }

  // ---------- Gallery (supplied photographs) ----------
  if (!(await prisma.galleryAlbum.findUnique({ where: { slug: "leadership-and-lineage" } }))) {
    // High-resolution photographs first, so they take the large tiles in grid layouts.
    const order = ["r-viduthalai", "arignar-anna", "kalaignar-karunanidhi", "thanthai-periyar", "mk-stalin", "n-r-elango"];
    const rank = (url: string) => {
      const i = order.findIndex((k) => url.includes(k));
      return i < 0 ? 99 : i;
    };
    const portraits = (await prisma.portrait.findMany()).sort((a, b) => rank(a.photo) - rank(b.photo));
    await prisma.galleryAlbum.create({
      data: {
        slug: "leadership-and-lineage",
        title: "Leadership and lineage",
        titleTa: "தலைமையும் மரபும்",
        description: "Portraits of the leaders of the Dravidian movement and of the Legal Wing.",
        category: "archive",
        status: "PUBLISHED",
        sortOrder: 0,
        photos: {
          create: portraits.map((p, i) => ({
            url: p.photo,
            caption: [p.nameEn, p.captionEn].filter(Boolean).join(" — "),
            captionTa: [p.nameTa, p.captionTa].filter(Boolean).join(" — "),
            sortOrder: i,
          })),
        },
      },
    });
    log.push(`gallery: leadership-and-lineage (${portraits.length} photographs)`);
  }

  if (log.length && admin) {
    await prisma.auditLog.create({
      data: { userId: admin.id, action: "create", entity: "Content", summary: `Added sourced content: ${log.join("; ")}`.slice(0, 500), ip: "local" },
    });
  }
  console.log(log.length ? log.join("\n") : "Nothing new to add.");
}

main().finally(() => prisma.$disconnect());
