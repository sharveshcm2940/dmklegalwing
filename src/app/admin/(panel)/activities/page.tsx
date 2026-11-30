import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { ACTIVITY_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { PageTitle, StatusBadge } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";
import { toggleActivity } from "../../actions/activities";

export const metadata = { title: "Activities" };

export default async function ActivitiesAdmin({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; category?: string; msg?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const sp = await searchParams;
  const where: Prisma.ActivityWhereInput = {};
  if (sp.q) where.OR = [{ title: { contains: sp.q } }, { location: { contains: sp.q } }];
  if (sp.status === "PUBLISHED" || sp.status === "DRAFT") where.status = sp.status;
  if (sp.category) where.category = sp.category;
  const items = await db.activity.findMany({ where, orderBy: { date: "desc" }, include: { _count: { select: { images: true } } }, take: 200 });

  return (
    <>
      <Flash message={sp.msg === "deleted" ? "Activity deleted." : sp.msg === "updated" ? "Activity updated." : undefined} />
      <PageTitle
        title="Activities"
        subtitle="Legal awareness programmes, conferences, meetings and other official activities."
        actions={
          <Link href="/admin/activities/new" className="a-btn a-btn--primary">
            New activity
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
            <span className="a-label">Status</span>
            <select className="a-input" name="status" defaultValue={sp.status ?? ""}>
              <option value="">All</option>
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
            </select>
          </label>
          <label className="a-field">
            <span className="a-label">Category</span>
            <select className="a-input" name="category" defaultValue={sp.category ?? ""}>
              <option value="">All</option>
              {ACTIVITY_CATEGORIES.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.en}
                </option>
              ))}
            </select>
          </label>
          <button className="a-btn a-btn--secondary">Filter</button>
        </form>
        {items.length === 0 ? (
          <p className="a-empty">No activities yet. Create the first one.</p>
        ) : (
          <div className="a-table-wrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th />
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Photos</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((a) => (
                  <tr key={a.id}>
                    <td>{a.coverImage ? <img src={a.coverImage} alt="" className="a-thumb" /> : <span className="a-thumb" style={{ display: "block" }} />}</td>
                    <td>
                      <Link href={`/admin/activities/${a.id}`}>{a.title}</Link>
                      {a.location && <div className="a-hint">{a.location}</div>}
                    </td>
                    <td>{catLabel(ACTIVITY_CATEGORIES, a.category)}</td>
                    <td>{formatDate(a.date)}</td>
                    <td>{a._count.images}</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                    <td>
                      <form action={toggleActivity} className="a-table__actions">
                        <input type="hidden" name="id" value={a.id} />
                        {a.status === "PUBLISHED" && (
                          <a href={`/activities/${a.slug}`} target="_blank" className="a-btn a-btn--ghost a-btn--sm">
                            View
                          </a>
                        )}
                        <button className="a-btn a-btn--secondary a-btn--sm">{a.status === "PUBLISHED" ? "Unpublish" : "Publish"}</button>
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
