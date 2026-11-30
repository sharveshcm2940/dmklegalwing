import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import LeaderForm from "../LeaderForm";

export const metadata = { title: "Edit office-bearer" };

export default async function EditLeader({ params }: { params: Promise<{ id: string }> }) {
  await requireUser(AREA_ROLE.leadership);
  const { id } = await params;
  const l = await db.leader.findUnique({ where: { id } });
  if (!l) notFound();
  return (
    <>
      <Link href="/admin/leadership" className="a-crumb">
        ← Leadership
      </Link>
      <PageTitle title={l.nameEn || l.nameTa} subtitle={l.designationEn} />
      <LeaderForm l={l} />
    </>
  );
}
