"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { saveImage, deleteStored, isFile, UploadError } from "@/lib/storage";
import { str, optStr, int, bool, isRedirect, type FormState } from "@/lib/admin-form";

const GROUPS = ["STATE", "JOINT_SECRETARY", "DEPUTY_SECRETARY", "HQ_ADVOCATE"] as const;
const phoneRe = /^[\d\s,+/-]*$/;

const leaderSchema = z.object({
  nameTa: z.string().min(2, "Enter the name in Tamil.").max(200),
  nameEn: z.string().max(200).nullable(),
  group: z.enum(GROUPS),
  designationEn: z.string().min(2, "Enter the designation in English.").max(200),
  designationTa: z.string().min(2, "Enter the designation in Tamil.").max(300),
  locationEn: z.string().max(150).nullable(),
  locationTa: z.string().max(200).nullable(),
  phone: z.string().max(60).regex(phoneRe, "Phone may contain digits, spaces, commas, + and - only.").nullable(),
});

export async function saveLeader(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.leadership);
  const id = str(fd, "id", 40);
  try {
    const parsed = leaderSchema.safeParse({
      nameTa: str(fd, "nameTa", 200),
      nameEn: optStr(fd, "nameEn", 200),
      group: str(fd, "group", 40),
      designationEn: str(fd, "designationEn", 200),
      designationTa: str(fd, "designationTa", 300),
      locationEn: optStr(fd, "locationEn", 150),
      locationTa: optStr(fd, "locationTa", 200),
      phone: optStr(fd, "phone", 60),
    });
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const existing = id ? await db.leader.findUnique({ where: { id } }) : null;
    if (id && !existing) return { error: "This profile no longer exists." };
    let photo = existing?.photo ?? null;
    const file = fd.get("photo");
    if (isFile(file)) {
      const saved = await saveImage(file);
      await deleteStored(photo);
      photo = saved.url;
    } else if (fd.get("removePhoto") === "on") {
      await deleteStored(photo);
      photo = null;
    }
    const data = { ...parsed.data, photo, showPhone: bool(fd, "showPhone"), active: bool(fd, "active"), sortOrder: int(fd, "sortOrder", 0) };
    const rec = existing ? await db.leader.update({ where: { id }, data }) : await db.leader.create({ data });
    await audit(user.id, existing ? "update" : "create", "Leader", `${existing ? "Updated" : "Added"} profile ${rec.nameEn || rec.nameTa}`, rec.id);
    redirect(`/admin/leadership?msg=saved`);
  } catch (e) {
    if (isRedirect(e)) throw e;
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "The profile could not be saved." };
  }
}

export async function deleteLeader(fd: FormData) {
  const user = await requireUser(AREA_ROLE.leadership);
  const id = str(fd, "id", 40);
  const l = await db.leader.findUnique({ where: { id } });
  if (l) {
    await db.leader.delete({ where: { id } });
    await deleteStored(l.photo);
    await audit(user.id, "delete", "Leader", `Deleted profile ${l.nameEn || l.nameTa}`, id);
  }
  redirect("/admin/leadership?msg=deleted");
}

export async function setLeaderPhones(fd: FormData) {
  const user = await requireUser(AREA_ROLE.leadership);
  const show = fd.get("show") === "1";
  const r = await db.leader.updateMany({ data: { showPhone: show } });
  await audit(user.id, show ? "publish_phones" : "hide_phones", "Leader", `${show ? "Published" : "Hid"} phone numbers for ${r.count} office-bearers`);
  redirect("/admin/leadership?msg=phones");
}

export async function reorderLeaders(fd: FormData) {
  const user = await requireUser(AREA_ROLE.leadership);
  const leaders = await db.leader.findMany({ select: { id: true, sortOrder: true } });
  for (const l of leaders) {
    const v = fd.get(`order_${l.id}`);
    if (v !== null && Number(v) !== l.sortOrder) await db.leader.update({ where: { id: l.id }, data: { sortOrder: int(fd, `order_${l.id}`, l.sortOrder) } });
  }
  await audit(user.id, "reorder", "Leader", "Changed office-bearer display order");
  redirect("/admin/leadership?msg=saved");
}

// ---------- Homepage portraits ----------

const portraitSchema = z.object({
  nameEn: z.string().min(2).max(200),
  nameTa: z.string().min(2).max(200),
  captionEn: z.string().max(200).nullable(),
  captionTa: z.string().max(300).nullable(),
  years: z.string().max(40).nullable(),
  kind: z.enum(["LINEAGE", "WING"]),
});

export async function savePortrait(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.leadership);
  const id = str(fd, "id", 40);
  try {
    const parsed = portraitSchema.safeParse({
      nameEn: str(fd, "nameEn", 200),
      nameTa: str(fd, "nameTa", 200),
      captionEn: optStr(fd, "captionEn", 200),
      captionTa: optStr(fd, "captionTa", 300),
      years: optStr(fd, "years", 40),
      kind: str(fd, "kind", 10),
    });
    if (!parsed.success) return { error: "Enter the name in English and Tamil." };
    const existing = id ? await db.portrait.findUnique({ where: { id } }) : null;
    let photo = existing?.photo ?? "";
    const file = fd.get("photo");
    if (isFile(file)) {
      const saved = await saveImage(file);
      await deleteStored(photo);
      photo = saved.url;
    }
    if (!photo) return { error: "Upload a portrait photograph." };
    const data = { ...parsed.data, photo, active: bool(fd, "active"), sortOrder: int(fd, "sortOrder", 0) };
    const rec = existing ? await db.portrait.update({ where: { id }, data }) : await db.portrait.create({ data });
    await audit(user.id, existing ? "update" : "create", "Portrait", `${existing ? "Updated" : "Added"} homepage portrait ${rec.nameEn}`, rec.id);
    redirect("/admin/leadership?msg=saved#portraits");
  } catch (e) {
    if (isRedirect(e)) throw e;
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "The portrait could not be saved." };
  }
}

export async function deletePortrait(fd: FormData) {
  const user = await requireUser(AREA_ROLE.leadership);
  const id = str(fd, "id", 40);
  const p = await db.portrait.findUnique({ where: { id } });
  if (p) {
    await db.portrait.delete({ where: { id } });
    await deleteStored(p.photo);
    await audit(user.id, "delete", "Portrait", `Deleted homepage portrait ${p.nameEn}`, id);
  }
  redirect("/admin/leadership?msg=deleted#portraits");
}
