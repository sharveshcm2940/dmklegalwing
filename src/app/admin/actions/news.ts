"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { uniqueSlug } from "@/lib/slug";
import { saveImage, deleteStored, isFile, UploadError } from "@/lib/storage";
import { NEWS_CATEGORIES } from "@/lib/taxonomy";
import { str, optStr, bool, dateTimeFromInput, isRedirect, type FormState } from "@/lib/admin-form";

const schema = z.object({
  title: z.string().min(3, "Headline must be at least 3 characters.").max(220),
  titleTa: z.string().max(300).nullable(),
  excerpt: z.string().min(10, "Add a short description (10+ characters).").max(600),
  excerptTa: z.string().max(1000).nullable(),
  body: z.string().min(1, "Add the article content.").max(80000),
  bodyTa: z.string().max(80000).nullable(),
  category: z.enum(NEWS_CATEGORIES.map((c) => c.key) as [string, ...string[]]),
  coverAlt: z.string().max(300).nullable(),
});

export async function saveNews(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const intent = str(fd, "intent", 20); // draft | publish | schedule | unpublish | save
  try {
    const parsed = schema.safeParse({
      title: str(fd, "title", 220),
      titleTa: optStr(fd, "titleTa", 300),
      excerpt: str(fd, "excerpt", 600),
      excerptTa: optStr(fd, "excerptTa", 1000),
      body: str(fd, "body", 80000),
      bodyTa: optStr(fd, "bodyTa", 80000),
      category: str(fd, "category", 40),
      coverAlt: optStr(fd, "coverAlt", 300),
    });
    if (!parsed.success) return { error: parsed.error.issues[0].message };

    const existing = id ? await db.newsArticle.findUnique({ where: { id } }) : null;
    if (id && !existing) return { error: "This article no longer exists." };

    const chosen = dateTimeFromInput(str(fd, "publishedAt", 16));
    let status = existing?.status ?? "DRAFT";
    let publishedAt = chosen ?? existing?.publishedAt ?? null;
    if (intent === "publish") {
      status = "PUBLISHED";
      publishedAt = chosen && chosen <= new Date() ? chosen : new Date();
    } else if (intent === "schedule") {
      if (!chosen || chosen <= new Date()) return { error: "To schedule, choose a publication date and time in the future." };
      status = "PUBLISHED";
      publishedAt = chosen;
    } else if (intent === "draft" || intent === "unpublish") {
      status = "DRAFT";
    } else if (status === "PUBLISHED" && !publishedAt) {
      publishedAt = new Date();
    }

    let coverImage = existing?.coverImage ?? null;
    const cover = fd.get("cover");
    if (isFile(cover)) {
      const saved = await saveImage(cover);
      await deleteStored(coverImage);
      coverImage = saved.url;
    } else if (fd.get("removeCover") === "on") {
      await deleteStored(coverImage);
      coverImage = null;
    }

    const data = { ...parsed.data, status, publishedAt, coverImage, featured: bool(fd, "featured") };
    let recordId = id;
    if (existing) {
      await db.newsArticle.update({ where: { id }, data });
    } else {
      recordId = (await db.newsArticle.create({ data: { ...data, slug: await uniqueSlug("newsArticle", parsed.data.title) } })).id;
    }
    const label = status === "DRAFT" ? "draft" : publishedAt && publishedAt > new Date() ? "scheduled" : "published";
    await audit(user.id, existing ? "update" : "create", "NewsArticle", `${existing ? "Updated" : "Created"} news “${parsed.data.title}” (${label})`, recordId);
    redirect(`/admin/news/${recordId}?saved=1`);
  } catch (e) {
    if (isRedirect(e)) throw e;
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "The article could not be saved. Please try again." };
  }
}

export async function deleteNews(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const a = await db.newsArticle.findUnique({ where: { id } });
  if (a) {
    await db.newsArticle.delete({ where: { id } });
    await deleteStored(a.coverImage);
    await audit(user.id, "delete", "NewsArticle", `Deleted news “${a.title}”`, id);
  }
  redirect("/admin/news?msg=deleted");
}

export async function toggleNews(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const a = await db.newsArticle.findUnique({ where: { id } });
  if (a) {
    const publish = a.status !== "PUBLISHED";
    await db.newsArticle.update({ where: { id }, data: { status: publish ? "PUBLISHED" : "DRAFT", publishedAt: publish ? new Date() : a.publishedAt } });
    await audit(user.id, publish ? "publish" : "unpublish", "NewsArticle", `${publish ? "Published" : "Unpublished"} “${a.title}”`, id);
  }
  redirect("/admin/news?msg=updated");
}
