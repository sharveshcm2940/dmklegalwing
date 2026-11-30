import Link from "next/link";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import ResourceForm from "../ResourceForm";

export const metadata = { title: "Upload document" };

export default async function NewResource() {
  await requireUser(AREA_ROLE.content);
  return (
    <>
      <Link href="/admin/resources" className="a-crumb">
        ← Resources
      </Link>
      <PageTitle title="Upload document" />
      <ResourceForm />
    </>
  );
}
