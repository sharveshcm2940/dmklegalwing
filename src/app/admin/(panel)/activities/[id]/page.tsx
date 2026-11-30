import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";
import ActivityForm from "../ActivityForm";

export const metadata = { title: "Edit activity" };

export default async function EditActivity({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const { id } = await params;
  const { saved } = await searchParams;
  const a = await db.activity.findUnique({ where: { id }, include: { images: { orderBy: { sortOrder: "asc" } } } });
  if (!a) notFound();
  return (
    <>
      <Flash message={saved ? "Saved." : undefined} />
      <Link href="/admin/activities" className="a-crumb">
        ← Activities
      </Link>
      <PageTitle title={a.title} subtitle={`Last updated ${a.updatedAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}`} />
      <ActivityForm key={a.updatedAt.toISOString()} a={a} />
    </>
  );
}
