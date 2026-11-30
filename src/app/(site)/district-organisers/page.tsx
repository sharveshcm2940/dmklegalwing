import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";
import { titleCase } from "@/lib/format";
import { PageHeader, SectionHead } from "@/components/site/ui";
import OrganiserDirectory from "@/components/site/OrganiserDirectory";
import OrganiserMap from "@/components/site/OrganiserMap";
import { ADMIN_DISTRICTS } from "@/lib/districts";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return {
    title: t.organisers,
    description: "District organisers of the DMK Legal Wing across Tamil Nadu, Puducherry and Karaikal.",
  };
}

export default async function OrganisersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const { lang, t } = await getDict();
  const rows = await db.organiser.findMany({ orderBy: [{ serial: "asc" }, { district: "asc" }] });
  const tnKeys = new Set(ADMIN_DISTRICTS.filter((d) => !d.ut).map((d) => d.key));
  const districtCount = new Set(rows.map((r) => r.adminDistrict).filter((k): k is string => !!k && tnKeys.has(k))).size;
  const utCount = rows.filter((r) => r.region === "PUDUCHERRY").length;

  // Phone numbers are only sent to the browser when publication is approved.
  const data = rows.map((o) => ({
    id: o.id,
    serial: o.serial,
    district: (lang === "ta" && o.districtTa) || titleCase(o.district),
    districtEn: titleCase(o.district),
    name: o.name,
    region: o.region,
    phones: o.showPhone ? o.phones : "",
  }));

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: t.home },
          { href: "/district-organisers", label: t.organisers },
        ]}
        eyebrow={lang === "ta" ? "மாவட்ட வாரியான அமைப்பு" : "The district network"}
        title={t.organisers}
        alt={lang === "ta" ? "District Organisers" : "மாவட்ட அமைப்பாளர்கள்"}
        aside={
          <div className="ph-figure">
            <b data-count={rows.length}>{rows.length}</b>
            <dl>
              <div>
                <dt data-count={districtCount}>{districtCount}</dt>
                <dd>{lang === "ta" ? "தமிழ்நாட்டு மாவட்டங்கள்" : "districts of Tamil Nadu"}</dd>
              </div>
              <div>
                <dt>{utCount}</dt>
                <dd>{lang === "ta" ? "புதுச்சேரி, காரைக்கால் அமைப்புகள்" : "units in Puducherry & Karaikal"}</dd>
              </div>
              <div>
                <dt data-count={rows.filter((r) => r.showPhone && r.phones).length}>{rows.filter((r) => r.showPhone && r.phones).length}</dt>
                <dd>{lang === "ta" ? "நேரடித் தொடர்பு எண்கள்" : "organisers reachable by phone"}</dd>
              </div>
            </dl>
          </div>
        }
        lead={
          lang === "ta"
            ? `தமிழ்நாடு, புதுச்சேரி, காரைக்கால் முழுவதும் ${rows.length} மாவட்ட அமைப்பாளர்கள். மாவட்டப் பெயரைத் தேடலாம், பகுதி வாரியாக வடிகட்டலாம்.`
            : `${rows.length} district organisers across Tamil Nadu, Puducherry and Karaikal. Search by district or organiser, or filter by region.`
        }
      />
      <section className="section" aria-labelledby="map-h">
        <div className="wrap">
          <SectionHead
            num="01"
            title={lang === "ta" ? "மாவட்ட வரைபடம்" : "Find your district"}
            alt={lang === "ta" ? "Find your district" : "மாவட்ட வரைபடம்"}
          />
          <h2 id="map-h" className="sr-only">
            {lang === "ta" ? "மாவட்ட வரைபடம்" : "District map"}
          </h2>
          <OrganiserMap
            lang={lang}
            units={rows.map((o) => ({
              id: o.id,
              unit: o.district,
              unitTa: o.districtTa,
              name: o.name,
              phones: o.showPhone ? o.phones : "",
              adminDistrict: o.adminDistrict,
            }))}
            labels={{
              selected: lang === "ta" ? "தேர்ந்தெடுக்கப்பட்ட மாவட்டம்" : "Selected administrative district",
              choose: lang === "ta" ? "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்" : "Choose a district",
              units: lang === "ta" ? "கழக அமைப்புகள்" : "party units",
              unit: lang === "ta" ? "அமைப்பு" : "Unit",
              none:
                lang === "ta"
                  ? "இந்த மாவட்டத்திற்கென தனி அமைப்பாளர் பட்டியலில் இல்லை. அருகிலுள்ள மாவட்ட அமைப்பாளரைத் தொடர்பு கொள்ளவும்."
                  : "No separate unit is listed for this district. Please contact the organiser of a neighbouring district.",
              ut: lang === "ta" ? "புதுச்சேரி ஒன்றியப் பகுதி:" : "Union Territory of Puducherry:",
              hint: lang === "ta" ? "வரைபடத்தில் ஒரு மாவட்டத்தைத் தொடவும் அல்லது பட்டியலிலிருந்து தேர்ந்தெடுக்கவும்." : "Tap a district on the map, or choose one from the list.",
              numberOnRequest: t.numberOnRequest,
              mergedNote:
                lang === "ta"
                  ? "வரைபடத்தில் மயிலாடுதுறை மாவட்டம் நாகப்பட்டினம் எல்லைக்குள் காட்டப்பட்டுள்ளது."
                  : "On this map, Mayiladuthurai district is shown within the Nagapattinam outline.",
            }}
          />
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap">
          <SectionHead num="02" title={lang === "ta" ? "முழுப் பட்டியல்" : "Full directory"} alt={lang === "ta" ? "Full directory" : "முழுப் பட்டியல்"} />
          <OrganiserDirectory
            rows={data}
            initialQuery={(q || "").slice(0, 80)}
            labels={{
              search: t.search,
              region: t.region,
              allRegions: t.allRegions,
              tamilNadu: t.tamilNadu,
              puducherry: t.puducherry,
              district: t.district,
              organiser: t.organiser,
              phone: t.phone,
              sort: lang === "ta" ? "வரிசை" : "Sort",
              sortAZ: t.sortAZ,
              sortZA: t.sortZA,
              sortSerial: t.sortSerial,
              noResults: t.noResults,
              hidden: t.numberOnRequest,
              showing: lang === "ta" ? "காட்டப்படுவது" : "Showing",
              of: lang === "ta" ? "/" : "of",
              placeholder: lang === "ta" ? "மாவட்டம் அல்லது பெயர்" : "District or name",
              all: lang === "ta" ? "அனைத்தும்" : "All",
            }}
          />
        </div>
      </section>
    </>
  );
}
