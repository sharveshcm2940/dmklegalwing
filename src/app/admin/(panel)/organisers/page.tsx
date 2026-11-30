import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { titleCase } from "@/lib/format";
import { PageTitle } from "@/components/admin/fields";
import { ActionForm, Flash, FileInput, SubmitButton, ValueButton } from "@/components/admin/forms";
import { importOrganisers, setOrganiserPhones } from "../../actions/organisers";

export const metadata = { title: "District organisers" };
const MSG: Record<string, string> = { saved: "Saved.", deleted: "Record deleted.", phones: "Phone visibility updated." };

export default async function OrganisersAdmin({ searchParams }: { searchParams: Promise<{ q?: string; region?: string; sort?: string; msg?: string }> }) {
  await requireUser(AREA_ROLE.organisers);
  const sp = await searchParams;
  const where: Prisma.OrganiserWhereInput = {};
  if (sp.q) where.OR = [{ district: { contains: sp.q.toUpperCase() } }, { name: { contains: sp.q } }, { phones: { contains: sp.q } }];
  if (sp.region === "TAMIL_NADU" || sp.region === "PUDUCHERRY") where.region = sp.region;
  const orderBy: Prisma.OrganiserOrderByWithRelationInput = sp.sort === "district" ? { district: "asc" } : { serial: "asc" };
  const [rows, total, shown] = await Promise.all([db.organiser.findMany({ where, orderBy }), db.organiser.count(), db.organiser.count({ where: { showPhone: true } })]);

  return (
    <>
      <Flash message={sp.msg ? MSG[sp.msg] : undefined} />
      <PageTitle
        title="District organisers"
        subtitle={`${total} records. Source: District Organisers Updated List (PDF).`}
        actions={
          <>
            <a href="/admin/organisers/export" className="a-btn a-btn--secondary">
              Export CSV
            </a>
            <Link href="/admin/organisers/new" className="a-btn a-btn--primary">
              Add organiser
            </Link>
          </>
        }
      />

      <div className="a-alert a-alert--info" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
        <span>
          Phone numbers are public for <strong>{shown}</strong> of {total} organisers. Hidden numbers are never sent to the browser.
        </span>
        <form action={setOrganiserPhones} className="a-actions">
          <ValueButton name="show" value="1">
            Publish all numbers
          </ValueButton>
          <ValueButton name="show" value="0" className="a-btn a-btn--ghost a-btn--sm">
            Hide all numbers
          </ValueButton>
        </form>
      </div>

      <section className="a-panel">
        <form className="a-toolbar">
          <label className="a-field a-grow">
            <span className="a-label">Search district, name or number</span>
            <input className="a-input" name="q" defaultValue={sp.q} type="search" />
          </label>
          <label className="a-field">
            <span className="a-label">Region</span>
            <select className="a-input" name="region" defaultValue={sp.region ?? ""}>
              <option value="">All</option>
              <option value="TAMIL_NADU">Tamil Nadu</option>
              <option value="PUDUCHERRY">Puducherry &amp; Karaikal</option>
            </select>
          </label>
          <label className="a-field">
            <span className="a-label">Sort</span>
            <select className="a-input" name="sort" defaultValue={sp.sort ?? ""}>
              <option value="">List order (Sl. No.)</option>
              <option value="district">District A–Z</option>
            </select>
          </label>
          <button className="a-btn a-btn--secondary">Apply</button>
        </form>
        <div className="a-table-wrap">
          <table className="a-table">
            <thead>
              <tr>
                <th>Sl.</th>
                <th>District</th>
                <th>Organiser</th>
                <th>Phone</th>
                <th>Region</th>
                <th>Public</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id}>
                  <td className="a-num">{o.serial ?? "—"}</td>
                  <td>
                    <Link href={`/admin/organisers/${o.id}`}>{titleCase(o.district)}</Link>
                  </td>
                  <td>
                    {o.name}
                    {o.notes && <div className="a-hint">{o.notes}</div>}
                  </td>
                  <td style={{ fontVariantNumeric: "tabular-nums" }}>{o.phones || "—"}</td>
                  <td>{o.region === "PUDUCHERRY" ? "Puducherry" : "Tamil Nadu"}</td>
                  <td>{o.showPhone ? <span className="a-badge a-badge--published">Shown</span> : <span className="a-badge a-badge--draft">Hidden</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p className="a-empty">No records match.</p>}
        </div>
      </section>

      <section className="a-panel">
        <div className="a-panel__head">
          <h2>Import from CSV</h2>
        </div>
        <div className="a-panel__body">
          <p className="a-muted" style={{ marginTop: 0 }}>
            Header row required. Columns: <code>serial, district, name, phones, region, show_phone, district_ta, notes, admin_district</code> — only <code>district</code> and{" "}
            <code>name</code> are mandatory. Separate multiple numbers with commas. The whole file is validated before anything is changed. Tip: export first to get a
            correctly formatted file.
          </p>
          <ActionForm action={importOrganisers} encType>
            <div className="a-grid">
              <FileInput name="csv" label="CSV file" accept=".csv,text/csv" required />
              <label className="a-field">
                <span className="a-label">Mode</span>
                <select className="a-input" name="mode" defaultValue="upsert">
                  <option value="upsert">Update matching districts, add new ones</option>
                  <option value="replace">Replace all existing records</option>
                </select>
              </label>
            </div>
            <div style={{ marginTop: "1rem" }}>
              <SubmitButton pendingText="Importing…">Import</SubmitButton>
            </div>
          </ActionForm>
        </div>
      </section>
    </>
  );
}
