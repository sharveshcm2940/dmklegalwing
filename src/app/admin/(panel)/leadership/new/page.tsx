import Link from "next/link";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import LeaderForm from "../LeaderForm";

export const metadata = { title: "Add office-bearer" };

export default async function NewLeader() {
  await requireUser(AREA_ROLE.leadership);
  return (
    <>
      <Link href="/admin/leadership" className="a-crumb">
        ← Leadership
      </Link>
      <PageTitle title="Add office-bearer" />
      <LeaderForm />
    </>
  );
}
