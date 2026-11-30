import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";
import ResourceForm from "../ResourceForm";

export const metadata = { title: "Edit document" };

export default async function EditResource({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const { id } = await params;
  const { saved } = await searchParams;
  const r = await db.resource.findUnique({ where: { id } });
  if (!r) notFound();
  return (
    <>
      <Flash message={saved ? "Saved." : undefined} />
      <Link href="/admin/resources" className="a-crumb">
        ← Resources
      </Link>
      <PageTitle title={r.title} />
      <ResourceForm key={r.updatedAt.toISOString()} r={r} />
    </>
  );
}
