"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { savePdf, deleteStored, isFile, UploadError } from "@/lib/storage";
import { RESOURCE_CATEGORIES } from "@/lib/taxonomy";
import { str, optStr, dateFromInput, isRedirect, type FormState } from "@/lib/admin-form";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters.").max(250),
  titleTa: z.string().max(350).nullable(),
  description: z.string().max(1500).nullable(),
  descriptionTa: z.string().max(2500).nullable(),
  category: z.enum(RESOURCE_CATEGORIES.map((c) => c.key) as [string, ...string[]]),
});

export async function saveResource(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const intent = str(fd, "intent", 20);
  try {
    const parsed = schema.safeParse({
      title: str(fd, "title", 250),
      titleTa: optStr(fd, "titleTa", 350),
      description: optStr(fd, "description", 1500),
      descriptionTa: optStr(fd, "descriptionTa", 2500),
      category: str(fd, "category", 40),
    });
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const publishedOn = dateFromInput(str(fd, "publishedOn", 10)) ?? new Date();
    const existing = id ? await db.resource.findUnique({ where: { id } }) : null;
    if (id && !existing) return { error: "This resource no longer exists." };

    const file = fd.get("file");
    let fileData = existing ? { fileUrl: existing.fileUrl, fileName: existing.fileName, fileSize: existing.fileSize } : null;
    if (isFile(file)) {
      const saved = await savePdf(file);
      if (existing) await deleteStored(existing.fileUrl);
      fileData = { fileUrl: saved.url, fileName: saved.fileName, fileSize: saved.size };
    }
    if (!fileData) return { error: "Attach the PDF document." };

    let status = existing?.status ?? "DRAFT";
    if (intent === "publish") status = "PUBLISHED";
    if (intent === "draft" || intent === "unpublish") status = "DRAFT";

    const data = { ...parsed.data, ...fileData, publishedOn, status };
    const rec = existing ? await db.resource.update({ where: { id }, data }) : await db.resource.create({ data });
    await audit(user.id, existing ? (isFile(file) ? "replace" : "update") : "create", "Resource", `${existing ? "Updated" : "Uploaded"} resource “${rec.title}” (${status.toLowerCase()})`, rec.id);
    redirect(`/admin/resources/${rec.id}?saved=1`);
  } catch (e) {
    if (isRedirect(e)) throw e;
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "The resource could not be saved." };
  }
}

export async function deleteResource(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const r = await db.resource.findUnique({ where: { id } });
  if (r) {
    await db.resource.delete({ where: { id } });
    await deleteStored(r.fileUrl);
    await audit(user.id, "delete", "Resource", `Deleted resource “${r.title}”`, id);
  }
  redirect("/admin/resources?msg=deleted");
}

export async function toggleResource(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const r = await db.resource.findUnique({ where: { id } });
  if (r) {
    const status = r.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    await db.resource.update({ where: { id }, data: { status } });
    await audit(user.id, status === "PUBLISHED" ? "publish" : "unpublish", "Resource", `${status === "PUBLISHED" ? "Published" : "Unpublished"} “${r.title}”`, id);
  }
  redirect("/admin/resources?msg=updated");
}
