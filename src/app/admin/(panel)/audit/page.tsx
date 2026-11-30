import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";

export const metadata = { title: "Audit log" };
const PER = 50;

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ page?: string; entity?: string }> }) {
  await requireUser("SUPER_ADMIN");
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const where = sp.entity ? { entity: sp.entity } : {};
  const [rows, total, entities] = await Promise.all([
    db.auditLog.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PER, take: PER, include: { user: { select: { name: true, email: true } } } }),
    db.auditLog.count({ where }),
    db.auditLog.findMany({ distinct: ["entity"], select: { entity: true } }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PER));
  return (
    <>
      <PageTitle title="Audit log" subtitle={`${total} recorded actions. Every create, update, delete, sign-in and setting change is logged.`} />
      <section className="a-panel">
        <form className="a-toolbar">
          <label className="a-field">
            <span className="a-label">Area</span>
            <select className="a-input" name="entity" defaultValue={sp.entity ?? ""}>
              <option value="">All</option>
              {entities.map((e) => (
                <option key={e.entity}>{e.entity}</option>
              ))}
            </select>
          </label>
          <button className="a-btn a-btn--secondary">Filter</button>
        </form>
        <div className="a-table-wrap">
          <table className="a-table">
            <thead>
              <tr>
                <th>When (IST)</th>
                <th>User</th>
                <th>Action</th>
                <th>Area</th>
                <th>Details</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ whiteSpace: "nowrap" }}>{r.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</td>
                  <td>{r.user?.name ?? "—"}</td>
                  <td>
                    <span className="a-badge a-badge--muted">{r.action}</span>
                  </td>
                  <td>{r.entity}</td>
                  <td>{r.summary}</td>
                  <td className="a-hint">{r.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <div className="a-actions">
        {page > 1 && (
          <Link className="a-btn a-btn--secondary a-btn--sm" href={`/admin/audit?page=${page - 1}${sp.entity ? `&entity=${sp.entity}` : ""}`}>
            ← Newer
          </Link>
        )}
        <span className="a-hint" style={{ alignSelf: "center" }}>
          Page {page} of {pages}
        </span>
        {page < pages && (
          <Link className="a-btn a-btn--secondary a-btn--sm" href={`/admin/audit?page=${page + 1}${sp.entity ? `&entity=${sp.entity}` : ""}`}>
            Older →
          </Link>
        )}
      </div>
    </>
  );
}
