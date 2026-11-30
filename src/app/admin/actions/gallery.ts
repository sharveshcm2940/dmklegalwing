"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { uniqueSlug } from "@/lib/slug";
import { saveImage, deleteStored, isFile, UploadError } from "@/lib/storage";
import { GALLERY_CATEGORIES } from "@/lib/taxonomy";
import { str, optStr, int, dateFromInput, isRedirect, type FormState } from "@/lib/admin-form";

const schema = z.object({
  title: z.string().min(3, "Album title must be at least 3 characters.").max(200),
  titleTa: z.string().max(300).nullable(),
  description: z.string().max(1500).nullable(),
  category: z.enum(GALLERY_CATEGORIES.map((c) => c.key) as [string, ...string[]]),
});

export async function saveAlbum(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const intent = str(fd, "intent", 20);
  try {
    const parsed = schema.safeParse({
      title: str(fd, "title", 200),
      titleTa: optStr(fd, "titleTa", 300),
      description: optStr(fd, "description", 1500),
      category: str(fd, "category", 40),
    });
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const existing = id ? await db.galleryAlbum.findUnique({ where: { id }, include: { photos: true } }) : null;
    if (id && !existing) return { error: "This album no longer exists." };

    let status = existing?.status ?? "DRAFT";
    if (intent === "publish") status = "PUBLISHED";
    if (intent === "draft" || intent === "unpublish") status = "DRAFT";

    const uploads = fd.getAll("photos").filter(isFile);
    if (uploads.length > 60) return { error: "Upload at most 60 photographs at a time." };
    const saved = [];
    for (const f of uploads) saved.push(await saveImage(f));

    const data = { ...parsed.data, status, eventDate: dateFromInput(str(fd, "eventDate", 10)), sortOrder: int(fd, "sortOrder", 0) };
    let albumId = id;
    if (existing) {
      await db.galleryAlbum.update({ where: { id }, data });
      for (const p of existing.photos) {
        await db.galleryPhoto.update({
          where: { id: p.id },
          data: {
            caption: optStr(fd, `caption_${p.id}`, 300),
            captionTa: optStr(fd, `captionTa_${p.id}`, 400),
            sortOrder: int(fd, `order_${p.id}`, p.sortOrder),
            published: fd.get(`pub_${p.id}`) === "on",
          },
        });
      }
    } else {
      albumId = (await db.galleryAlbum.create({ data: { ...data, slug: await uniqueSlug("galleryAlbum", parsed.data.title) } })).id;
    }
    if (saved.length) {
      const max = await db.galleryPhoto.aggregate({ where: { albumId }, _max: { sortOrder: true } });
      let order = (max._max.sortOrder ?? 0) + 1;
      await db.galleryPhoto.createMany({ data: saved.map((s) => ({ albumId, url: s.url, width: s.width, height: s.height, sortOrder: order++ })) });
    }
    await audit(
      user.id,
      existing ? "update" : "create",
      "GalleryAlbum",
      `${existing ? "Updated" : "Created"} album “${parsed.data.title}”${saved.length ? `, added ${saved.length} photograph(s)` : ""}`,
      albumId,
    );
    redirect(`/admin/gallery/${albumId}?saved=1`);
  } catch (e) {
    if (isRedirect(e)) throw e;
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "The album could not be saved." };
  }
}

export async function deleteAlbum(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const id = str(fd, "id", 40);
  const a = await db.galleryAlbum.findUnique({ where: { id }, include: { photos: true } });
  if (a) {
    await db.galleryAlbum.delete({ where: { id } });
    for (const p of a.photos) await deleteStored(p.url);
    await audit(user.id, "delete", "GalleryAlbum", `Deleted album “${a.title}” (${a.photos.length} photographs)`, id);
  }
  redirect("/admin/gallery?msg=deleted");
}

export async function deletePhoto(fd: FormData) {
  const user = await requireUser(AREA_ROLE.content);
  const photoId = str(fd, "photoId", 40);
  const p = await db.galleryPhoto.findUnique({ where: { id: photoId } });
  if (!p) redirect("/admin/gallery");
  await db.galleryPhoto.delete({ where: { id: photoId } });
  await deleteStored(p.url);
  await audit(user.id, "delete", "GalleryPhoto", "Deleted a gallery photograph", p.albumId);
  redirect(`/admin/gallery/${p.albumId}?saved=1`);
}
