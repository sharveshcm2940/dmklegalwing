import Link from "next/link";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import ActivityForm from "../ActivityForm";

export const metadata = { title: "New activity" };

export default async function NewActivity() {
  await requireUser(AREA_ROLE.content);
  return (
    <>
      <Link href="/admin/activities" className="a-crumb">
        ← Activities
      </Link>
      <PageTitle title="New activity" />
      <ActivityForm />
    </>
  );
}
