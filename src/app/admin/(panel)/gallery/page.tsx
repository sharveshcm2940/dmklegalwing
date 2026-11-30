import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { GALLERY_CATEGORIES, catLabel } from "@/lib/taxonomy";
import { PageTitle, StatusBadge } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";

export const metadata = { title: "Gallery" };

export default async function GalleryAdmin({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const { msg } = await searchParams;
  const albums = await db.galleryAlbum.findMany({
    orderBy: [{ sortOrder: "asc" }, { eventDate: "desc" }],
    include: { photos: { orderBy: { sortOrder: "asc" }, take: 1 }, _count: { select: { photos: true } } },
  });
  return (
    <>
      <Flash message={msg === "deleted" ? "Album deleted." : undefined} />
      <PageTitle
        title="Gallery"
        subtitle="Photograph albums for events, conferences and programmes."
        actions={
          <Link href="/admin/gallery/new" className="a-btn a-btn--primary">
            New album
          </Link>
        }
      />
      <section className="a-panel">
        {albums.length === 0 ? (
          <p className="a-empty">No albums yet. Create an album, then upload photographs into it.</p>
        ) : (
          <div className="a-table-wrap">
            <table className="a-table">
              <thead>
                <tr>
                  <th />
                  <th>Album</th>
                  <th>Category</th>
                  <th>Event date</th>
                  <th>Photos</th>
                  <th>Order</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {albums.map((a) => (
                  <tr key={a.id}>
                    <td>{a.photos[0] ? <img src={a.photos[0].url} alt="" className="a-thumb" /> : <span className="a-thumb" style={{ display: "block" }} />}</td>
                    <td>
                      <Link href={`/admin/gallery/${a.id}`}>{a.title}</Link>
                    </td>
                    <td>{catLabel(GALLERY_CATEGORIES, a.category)}</td>
                    <td>{a.eventDate ? formatDate(a.eventDate) : "—"}</td>
                    <td>{a._count.photos}</td>
                    <td className="a-num">{a.sortOrder}</td>
                    <td>
                      <StatusBadge status={a.status} />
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
