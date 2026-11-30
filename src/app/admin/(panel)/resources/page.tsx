import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { fileSize, formatDate } from "@/lib/format";
import { RESOURCE_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { PageTitle, StatusBadge } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";
import { toggleResource } from "../../actions/resources";

export const metadata = { title: "Resources" };

export default async function ResourcesAdmin({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; msg?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const sp = await searchParams;
  const where: Prisma.ResourceWhereInput = {};
  if (sp.q) where.title = { contains: sp.q };
  if (sp.category) where.category = sp.category;
  const items = await db.resource.findMany({ where, orderBy: { publishedOn: "desc" }, take: 300 });
  return (
    <>
      <Flash message={sp.msg === "deleted" ? "Resource deleted." : sp.msg === "updated" ? "Resource updated." : undefined} />
      <PageTitle
        title="Resources"
        subtitle="Legal documents, notifications, circulars and publications (PDF)."
        actions={
          <Link href="/admin/resources/new" className="a-btn a-btn--primary">
            Upload document
          </Link>
        }
      />
      <section className="a-panel">
        <form className="a-toolbar">
          <label className="a-field a-grow">
            <span className="a-label">Search</span>
            <input className="a-input" name="q" defaultValue={sp.q} type="search" />
          </label>
          <label className="a-field">
            <span className="a-label">Category</span>
            <select className="a-input" name="category" defaultValue={sp.category ?? ""}>
              <option value="">All</option>
              {RESOURCE_CATEGORIES.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.en}
                </option>
              ))}
            </select>
          </label>
          <button className="a-btn a-btn--secondary">Filter</button>
        </form>
        {items.length === 0 ? (
          <p className="a-empty">No documents uploaded yet.</p>
        ) : (
          <div className="a-table-wrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>File</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <Link href={`/admin/resources/${r.id}`}>{r.title}</Link>
                    </td>
                    <td>{catLabel(RESOURCE_CATEGORIES, r.category)}</td>
                    <td>{formatDate(r.publishedOn)}</td>
                    <td>
                      <a href={r.fileUrl} target="_blank" rel="noopener">
                        PDF
                      </a>{" "}
                      <span className="a-hint" style={{ display: "inline" }}>
                        {fileSize(r.fileSize)}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>
                      <form action={toggleResource} className="a-table__actions">
                        <input type="hidden" name="id" value={r.id} />
                        <button className="a-btn a-btn--secondary a-btn--sm">{r.status === "PUBLISHED" ? "Unpublish" : "Publish"}</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
