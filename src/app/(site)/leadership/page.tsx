import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getDict, pick } from "@/lib/i18n";
import { LEADER_GROUPS } from "@/lib/taxonomy";
import { Duo, PageHeader } from "@/components/site/ui";
import Tel from "@/components/site/Tel";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDict();
  return { title: t.leadership, description: "State leadership, joint secretaries, deputy secretaries and headquarters advocates of the DMK Legal Wing." };
}

const anchors: Record<string, string> = { STATE: "state", JOINT_SECRETARY: "joint", DEPUTY_SECRETARY: "deputy", HQ_ADVOCATE: "hq" };

export default async function LeadershipPage() {
  const { lang, t } = await getDict();
  const ta = lang === "ta";
  const leaders = await db.leader.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }] });
  const state = leaders.filter((l) => l.group === "STATE");
  const other = ta ? "en" : "ta";

  return (
    <>
      <PageHeader
        variant="dark"
        aside={
          state.length >= 2 && state.every((l) => l.photo) ? (
            <div className="ph-diptych">
              {state.slice(0, 2).map((l, i) => (
                <Duo
                  key={l.id}
                  src={l.photo!}
                  alt={pick(lang, l.nameEn, l.nameTa)}
                  fig={`0${i + 1}`}
                  caption={`${pick(lang, l.nameEn, l.nameTa)} — ${pick(lang, l.designationEn, l.designationTa)}`}
                />
              ))}
            </div>
          ) : undefined
        }
        crumbs={[
          { href: "/", label: t.home },
          { href: "/leadership", label: t.leadership },
        ]}
        eyebrow={ta ? "சட்டத்துறை மாநில நிர்வாகிகள்" : "Office-bearers of the Legal Wing"}
        title={t.leadership}
        alt={ta ? "Leadership" : "சட்டத்துறை நிர்வாகிகள்"}
        lead={
          ta
            ? `சட்டத்துறையின் ${leaders.length} மாநில நிர்வாகிகள் — தலைமை, இணைச் செயலாளர்கள், துணைச் செயலாளர்கள், தலைமைக் கழக வழக்கறிஞர்கள்.`
            : `The ${leaders.length} state office-bearers of the Legal Wing — its leadership, joint secretaries, deputy secretaries and headquarters advocates.`
        }
      />

      {state.length > 0 && (
        <section className="section section--white" id="state" aria-labelledby="state-h">
          <div className="wrap">
            <h2 id="state-h" className="sr-only">
              {t.stateLeadership}
            </h2>
            <div className="state-leaders">
              {state.map((l, i) => (
                <article key={l.id} className="state-leader state-leader--type" data-reveal style={{ ["--d" as string]: i }}>
                  <span className="state-leader__no">0{i + 1}</span>
                  <div>
                    <p className="state-leader__role">{pick(lang, l.designationEn, l.designationTa)}</p>
                    <h3 className="state-leader__name">{pick(lang, l.nameEn, l.nameTa)}</h3>
                    <p className="state-leader__alt" lang={other}>
                      {other === "ta" ? l.nameTa : l.nameEn || ""}
                    </p>
                    {l.showPhone && l.phone && <Tel phones={l.phone} show hiddenLabel="" />}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: "clamp(2rem, 3vw, 3rem)" }}>
        <div className="wrap">
          {LEADER_GROUPS.filter((g) => g.key !== "STATE").map((g) => {
            const list = leaders.filter((l) => l.group === g.key);
            if (!list.length) return null;
            return (
              <section key={g.key} id={anchors[g.key]} className="roster" aria-labelledby={`h-${g.key}`}>
                <header className="roster__head" data-reveal>
                  <h2 id={`h-${g.key}`}>{g[lang]}</h2>
                  <p lang={other}>{g[other]}</p>
                  <p className="roster__count">{String(list.length).padStart(2, "0")}</p>
                </header>
                <ol className="roster__list" data-reveal style={{ ["--d" as string]: 1 }}>
                  {list.map((l) => (
                    <li key={l.id}>
                      <span className="roster__name">
                        {pick(lang, l.nameEn, l.nameTa)}
                        {!ta && l.nameEn && <small lang="ta">{l.nameTa}</small>}
                      </span>
                      <span className="roster__place">{pick(lang, l.locationEn, l.locationTa)}</span>
                      <Tel phones={l.phone} show={l.showPhone} hiddenLabel="" />
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}
