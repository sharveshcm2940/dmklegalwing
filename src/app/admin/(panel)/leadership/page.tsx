import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { LEADER_GROUPS } from "@/lib/taxonomy";
import { PageTitle } from "@/components/admin/fields";
import { Flash, ValueButton } from "@/components/admin/forms";
import { reorderLeaders, setLeaderPhones } from "../../actions/leadership";

export const metadata = { title: "Leadership" };

const MSG: Record<string, string> = { saved: "Saved.", deleted: "Deleted.", phones: "Phone visibility updated." };

export default async function LeadershipAdmin({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  await requireUser(AREA_ROLE.leadership);
  const { msg } = await searchParams;
  const [leaders, portraits] = await Promise.all([
    db.leader.findMany({ orderBy: { sortOrder: "asc" } }),
    db.portrait.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const shown = leaders.filter((l) => l.showPhone).length;

  return (
    <>
      <Flash message={msg ? MSG[msg] : undefined} />
      <PageTitle
        title="Leadership"
        subtitle="State office-bearers of the Legal Wing, and the portraits shown on the homepage."
        actions={
          <Link href="/admin/leadership/new" className="a-btn a-btn--primary">
            Add office-bearer
          </Link>
        }
      />

      <div className="a-alert a-alert--info" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
        <span>
          Phone numbers are public for <strong>{shown}</strong> of {leaders.length} office-bearers. Publish only numbers approved for publication.
        </span>
        <form action={setLeaderPhones} className="a-actions">
          <ValueButton name="show" value="1">
            Publish all numbers
          </ValueButton>
          <ValueButton name="show" value="0" className="a-btn a-btn--ghost a-btn--sm">
            Hide all numbers
          </ValueButton>
        </form>
      </div>

      <form action={reorderLeaders}>
        {LEADER_GROUPS.map((g) => {
          const list = leaders.filter((l) => l.group === g.key);
          return (
            <section key={g.key} className="a-panel">
              <div className="a-panel__head">
                <h2>
                  {g.en} <span className="a-muted" lang="ta" style={{ fontWeight: 400 }}>· {g.ta}</span>
                </h2>
                <span className="a-badge a-badge--muted">{list.length}</span>
              </div>
              {list.length === 0 ? (
                <p className="a-empty">None.</p>
              ) : (
                <div className="a-table-wrap">
                  <table className="a-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Name</th>
                        <th>Location</th>
                        <th>Phone</th>
                        <th>Public</th>
                      </tr>
                    </thead>
                    <tbody>
                      {list.map((l) => (
                        <tr key={l.id} style={l.active ? undefined : { opacity: 0.55 }}>
                          <td style={{ width: 90 }}>
                            <input className="a-input" type="number" name={`order_${l.id}`} defaultValue={l.sortOrder} style={{ width: 70, minHeight: 32 }} aria-label="Order" />
                          </td>
                          <td>
                            <Link href={`/admin/leadership/${l.id}`} lang="ta">
                              {l.nameTa}
                            </Link>
                            <div className="a-hint">{l.nameEn || "English name not set"}</div>
                          </td>
                          <td>{l.locationEn || l.locationTa || "—"}</td>
                          <td style={{ fontVariantNumeric: "tabular-nums" }}>{l.phone || "—"}</td>
                          <td>
                            {l.showPhone ? <span className="a-badge a-badge--published">Shown</span> : <span className="a-badge a-badge--draft">Hidden</span>}
                            {!l.active && <span className="a-badge a-badge--muted" style={{ marginLeft: 4 }}>Inactive</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          );
        })}
        <button className="a-btn a-btn--secondary" style={{ marginBottom: "2rem" }}>
          Save display order
        </button>
      </form>

      <section className="a-panel" id="portraits">
        <div className="a-panel__head">
          <h2>Homepage portraits</h2>
          <Link href="/admin/leadership/portraits/new" className="a-btn a-btn--secondary a-btn--sm">
            Add portrait
          </Link>
        </div>
        <div className="a-panel__body">
          <div className="a-photos">
            {portraits.map((p) => (
              <Link key={p.id} href={`/admin/leadership/portraits/${p.id}`} className="a-photo" style={{ textDecoration: "none", color: "inherit", opacity: p.active ? 1 : 0.5 }}>
                <img src={p.photo} alt="" style={{ objectPosition: "50% 20%" }} />
                <div className="a-photo__body">
                  <strong>{p.nameEn}</strong>
                  <span className="a-hint">
                    {p.kind === "LINEAGE" ? "Hero lineage" : "Legal Wing leaders"} · order {p.sortOrder}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
