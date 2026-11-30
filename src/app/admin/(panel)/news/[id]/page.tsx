import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { PageTitle } from "@/components/admin/fields";
import { Flash } from "@/components/admin/forms";
import NewsForm from "../NewsForm";

export const metadata = { title: "Edit article" };

export default async function EditNews({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireUser(AREA_ROLE.content);
  const { id } = await params;
  const { saved } = await searchParams;
  const a = await db.newsArticle.findUnique({ where: { id } });
  if (!a) notFound();
  return (
    <>
      <Flash message={saved ? "Saved." : undefined} />
      <Link href="/admin/news" className="a-crumb">
        ← News
      </Link>
      <PageTitle title={a.title} />
      <NewsForm key={a.updatedAt.toISOString()} a={a} />
    </>
  );
}
