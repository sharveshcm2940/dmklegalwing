import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { titleCase } from "@/lib/format";
import { PageTitle } from "@/components/admin/fields";
import OrganiserForm from "../OrganiserForm";

export const metadata = { title: "District organiser" };

export default async function OrganiserPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(AREA_ROLE.organisers);
  const { id } = await params;
  const o = id === "new" ? null : await db.organiser.findUnique({ where: { id } });
  if (id !== "new" && !o) notFound();
  return (
    <>
      <Link href="/admin/organisers" className="a-crumb">
        ← District organisers
      </Link>
      <PageTitle title={o ? titleCase(o.district) : "Add organiser"} subtitle={o?.name} />
      <OrganiserForm o={o} />
    </>
  );
}
