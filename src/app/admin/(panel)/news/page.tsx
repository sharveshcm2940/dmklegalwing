import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { NEWS_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { PageTitle, StatusBadge } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";
import { toggleNews } from "../../actions/news";

export const metadata = { title: "News" };

export default async function NewsAdmin({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; msg?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const sp = await searchParams;
  const where: Prisma.NewsArticleWhereInput = {};
  if (sp.q) where.OR = [{ title: { contains: sp.q } }, { excerpt: { contains: sp.q } }];
  if (sp.status === "PUBLISHED") where.AND = [{ status: "PUBLISHED" }, { publishedAt: { lte: new Date() } }];
  if (sp.status === "SCHEDULED") where.AND = [{ status: "PUBLISHED" }, { publishedAt: { gt: new Date() } }];
  if (sp.status === "DRAFT") where.status = "DRAFT";
  const items = await db.newsArticle.findMany({ where, orderBy: [{ updatedAt: "desc" }], take: 200 });

  return (
    <>
      <Flash message={sp.msg === "deleted" ? "Article deleted." : sp.msg === "updated" ? "Article updated." : undefined} />
      <PageTitle
        title="News & announcements"
        subtitle="Create, schedule and publish articles."
        actions={
          <Link href="/admin/news/new" className="a-btn a-btn--primary">
            Write article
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
              <option value="SCHEDULED">Scheduled</option>
              <option value="DRAFT">Draft</option>
            </select>
          </label>
          <button className="a-btn a-btn--secondary">Filter</button>
        </form>
        {items.length === 0 ? (
          <p className="a-empty">No articles found.</p>
        ) : (
          <div className="a-table-wrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th />
                  <th>Headline</th>
                  <th>Category</th>
                  <th>Publication date</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((a) => (
                  <tr key={a.id}>
                    <td>{a.coverImage ? <img src={a.coverImage} alt="" className="a-thumb" /> : <span className="a-thumb" style={{ display: "block" }} />}</td>
                    <td>
                      <Link href={`/admin/news/${a.id}`}>{a.title}</Link>
                      {a.featured && <span className="a-badge a-badge--new" style={{ marginLeft: 8 }}>Featured</span>}
                    </td>
                    <td>{catLabel(NEWS_CATEGORIES, a.category)}</td>
                    <td>{a.publishedAt ? formatDate(a.publishedAt, "en", { hour: "2-digit", minute: "2-digit" }) : "—"}</td>
                    <td>
                      <StatusBadge status={a.status} publishedAt={a.publishedAt} />
                    </td>
                    <td>
                      <form action={toggleNews} className="a-table__actions">
                        <input type="hidden" name="id" value={a.id} />
                        <button className="a-btn a-btn--secondary a-btn--sm">{a.status === "PUBLISHED" ? "Unpublish" : "Publish now"}</button>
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
