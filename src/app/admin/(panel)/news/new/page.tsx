import Link from "next/link";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import NewsForm from "../NewsForm";

export const metadata = { title: "Write article" };

export default async function NewNews() {
  await requireUser(AREA_ROLE.content);
  return (
    <>
      <Link href="/admin/news" className="a-crumb">
        ← News
      </Link>
      <PageTitle title="Write article" />
      <NewsForm />
    </>
  );
}
