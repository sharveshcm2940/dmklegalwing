"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { uniqueSlug } from "@/lib/slug";
import { saveImage, deleteStored, isFile, UploadError } from "@/lib/storage";
import { ACTIVITY_CATEGORIES } from "@/lib/taxonomy";
import { str, optStr, int, dateFromInput, isRedirect, type FormState } from "@/lib/admin-form";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters.").max(200),
  titleTa: z.string().max(300).nullable(),
  summary: z.string().min(10, "Add a short summary (10+ characters).").max(600),
  summaryTa: z.string().max(1000).nullable(),
  body: z.string().min(1, "Add the activity description.").max(50000),
  bodyTa: z.string().max(50000).nullable(),
  category: z.enum(ACTIVITY_CATEGORIES.map((c) => c.key) as [string, ...string[]]),
  location: z.string().max(200).nullable(),
  locationTa: z.string().max(300).nullable(),
  coverAlt: z.string().max(300).nullable(),
});

export async function saveActivity(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const intent = str(fd, "intent", 20); // draft | publish | unpublish | save
  try {
    const parsed = schema.safeParse({
      title: str(fd, "title", 200),
      titleTa: optStr(fd, "titleTa", 300),
      summary: str(fd, "summary", 600),
      summaryTa: optStr(fd, "summaryTa", 1000),
      body: str(fd, "body", 50000),
      bodyTa: optStr(fd, "bodyTa", 50000),
      category: str(fd, "category", 40),
      location: optStr(fd, "location", 200),
      locationTa: optStr(fd, "locationTa", 300),
      coverAlt: optStr(fd, "coverAlt", 300),
    });
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const date = dateFromInput(str(fd, "date", 10));
    if (!date) return { error: "Choose the date of the activity." };

    const existing = id ? await db.activity.findUnique({ where: { id } }) : null;
    if (id && !existing) return { error: "This activity no longer exists." };

    let status = existing?.status ?? "DRAFT";
    if (intent === "publish") status = "PUBLISHED";
    if (intent === "draft" || intent === "unpublish") status = "DRAFT";

    // Images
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
    const uploads = fd.getAll("images").filter(isFile);
    if (uploads.length > 40) return { error: "Upload at most 40 images at a time." };
    const savedImages = [];
    for (const f of uploads) savedImages.push(await saveImage(f));

    const data = {
      ...parsed.data,
      date,
      status,
      coverImage,
      publishedAt: status === "PUBLISHED" ? (existing?.publishedAt ?? new Date()) : existing?.publishedAt ?? null,
    };

    let recordId = id;
    if (existing) {
      await db.activity.update({ where: { id }, data });
      // captions and order for existing gallery images
      const imgs = await db.activityImage.findMany({ where: { activityId: id } });
      for (const img of imgs) {
        await db.activityImage.update({
          where: { id: img.id },
          data: { caption: optStr(fd, `caption_${img.id}`, 300), sortOrder: int(fd, `order_${img.id}`, img.sortOrder) },
        });
      }
    } else {
      const created = await db.activity.create({ data: { ...data, slug: await uniqueSlug("activity", parsed.data.title) } });
      recordId = created.id;
    }
    if (savedImages.length) {
      const max = await db.activityImage.aggregate({ where: { activityId: recordId }, _max: { sortOrder: true } });
      let order = (max._max.sortOrder ?? 0) + 1;
      await db.activityImage.createMany({
        data: savedImages.map((s) => ({ activityId: recordId, url: s.url, width: s.width, height: s.height, sortOrder: order++ })),
      });
    }
    await audit(
      user.id,
      existing ? (intent === "publish" && existing.status !== "PUBLISHED" ? "publish" : intent === "unpublish" ? "unpublish" : "update") : "create",
      "Activity",
      `${existing ? "Updated" : "Created"} activity “${parsed.data.title}” (${status.toLowerCase()})`,
      recordId,
    );
    redirect(`/admin/activities/${recordId}?saved=1`);
  } catch (e) {
    if (isRedirect(e)) throw e;
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "The activity could not be saved. Please try again." };
  }
}

export async function deleteActivity(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const a = await db.activity.findUnique({ where: { id }, include: { images: true } });
  if (a) {
    await db.activity.delete({ where: { id } });
    await deleteStored(a.coverImage);
    for (const i of a.images) await deleteStored(i.url);
    await audit(user.id, "delete", "Activity", `Deleted activity “${a.title}”`, id);
  }
  redirect("/admin/activities?msg=deleted");
}

export async function deleteActivityImage(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const imageId = str(fd, "imageId", 40);
  const img = await db.activityImage.findUnique({ where: { id: imageId } });
  if (img) {
    await db.activityImage.delete({ where: { id: imageId } });
    await deleteStored(img.url);
    await audit(user.id, "delete", "ActivityImage", "Removed an activity photograph", img.activityId);
    redirect(`/admin/activities/${img.activityId}?saved=1`);
  }
  redirect("/admin/activities");
}

export async function toggleActivity(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const a = await db.activity.findUnique({ where: { id } });
  if (a) {
    const status = a.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    await db.activity.update({ where: { id }, data: { status, publishedAt: a.publishedAt ?? (status === "PUBLISHED" ? new Date() : null) } });
    await audit(user.id, status === "PUBLISHED" ? "publish" : "unpublish", "Activity", `${status === "PUBLISHED" ? "Published" : "Unpublished"} “${a.title}”`, id);
  }
  redirect("/admin/activities?msg=updated");
}
