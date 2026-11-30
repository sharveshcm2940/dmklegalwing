import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";
import AlbumForm from "../AlbumForm";

export const metadata = { title: "Edit album" };

export default async function EditAlbum({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const { id } = await params;
  const { saved } = await searchParams;
  const a = await db.galleryAlbum.findUnique({ where: { id }, include: { photos: { orderBy: { sortOrder: "asc" } } } });
  if (!a) notFound();
  return (
    <>
      <Flash message={saved ? "Saved." : undefined} />
      <Link href="/admin/gallery" className="a-crumb">
        ← Gallery
      </Link>
      <PageTitle title={a.title} />
      <AlbumForm key={a.updatedAt.toISOString() + a.photos.length} a={a} />
    </>
  );
}
