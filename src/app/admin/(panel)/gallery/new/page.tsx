import Link from "next/link";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import AlbumForm from "../AlbumForm";

export const metadata = { title: "New album" };

export default async function NewAlbum() {
  await requireUser(AREA_ROLE.content);
  return (
    <>
      <Link href="/admin/gallery" className="a-crumb">
        ← Gallery
      </Link>
      <PageTitle title="New album" />
      <AlbumForm />
    </>
  );
}
