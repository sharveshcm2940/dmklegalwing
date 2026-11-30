"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { parseCsv } from "@/lib/csv";
import { isFile } from "@/lib/storage";
import { districtByKey, unitToDistrict, unitToTamil } from "@/lib/districts";
import { str, optStr, bool, isRedirect, type FormState } from "@/lib/admin-form";

const phonesRe = /^[\d\s,+/-]*$/;

const schema = z.object({
  serial: z.number().int().min(0).max(9999).nullable(),
  district: z.string().min(2, "Enter the district name.").max(120),
  districtTa: z.string().max(160).nullable(),
  name: z.string().min(1, "Enter the organiser's name.").max(160),
  phones: z.string().max(120).regex(phonesRe, "Phone numbers may contain digits, spaces, commas, / + and - only."),
  region: z.enum(["TAMIL_NADU", "PUDUCHERRY"]),
  notes: z.string().max(500).nullable(),
});

const normPhones = (s: string) =>
  s
    .split(/[,/]/)
    .map((p) => p.replace(/[^\d+]/g, ""))
    .filter(Boolean)
    .join(", ");

export async function saveOrganiser(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.organisers);
  const id = str(fd, "id", 40);
  try {
    const serialRaw = str(fd, "serial", 6);
    const parsed = schema.safeParse({
      serial: serialRaw ? Number(serialRaw) : null,
      district: str(fd, "district", 120).replace(/\s+/g, " ").toUpperCase(),
      districtTa: optStr(fd, "districtTa", 160),
      name: str(fd, "name", 160),
      phones: str(fd, "phones", 120),
      region: str(fd, "region", 20),
      notes: optStr(fd, "notes", 500),
    });
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const chosen = str(fd, "adminDistrict", 40);
    const adminDistrict = districtByKey(chosen)?.key ?? unitToDistrict(parsed.data.district);
    const data = {
      ...parsed.data,
      districtTa: parsed.data.districtTa ?? unitToTamil(parsed.data.district),
      adminDistrict,
      phones: normPhones(parsed.data.phones),
      showPhone: bool(fd, "showPhone"),
    };
    const rec = id ? await db.organiser.update({ where: { id }, data }) : await db.organiser.create({ data });
    await audit(user.id, id ? "update" : "create", "Organiser", `${id ? "Updated" : "Added"} organiser ${rec.name} (${rec.district})`, rec.id);
    redirect("/admin/organisers?msg=saved");
  } catch (e) {
    if (isRedirect(e)) throw e;
    console.error(e);
    return { error: "The record could not be saved." };
  }
}

export async function deleteOrganiser(fd: FormData) {
  const user = await requireUser(AREA_ROLE.organisers);
  const id = str(fd, "id", 40);
  const o = await db.organiser.findUnique({ where: { id } });
  if (o) {
    await db.organiser.delete({ where: { id } });
    await audit(user.id, "delete", "Organiser", `Deleted organiser ${o.name} (${o.district})`, id);
  }
  redirect("/admin/organisers?msg=deleted");
}

export async function setOrganiserPhones(fd: FormData) {
  const user = await requireUser(AREA_ROLE.organisers);
  const show = fd.get("show") === "1";
  const r = await db.organiser.updateMany({ data: { showPhone: show } });
  await audit(user.id, show ? "publish_phones" : "hide_phones", "Organiser", `${show ? "Published" : "Hid"} phone numbers for ${r.count} district organisers`);
  redirect("/admin/organisers?msg=phones");
}

/**
 * CSV columns (header row required, case-insensitive):
 *   serial, district, name, phones, region, show_phone, district_ta, notes
 * Only district and name are mandatory. region: TAMIL_NADU | PUDUCHERRY (default TAMIL_NADU).
 * mode=upsert updates rows that match on district (case-insensitive) and adds the rest.
 * mode=replace deletes all existing records first (after the whole file validates).
 */
export async function importOrganisers(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.organisers);
  const file = fd.get("csv");
  const mode = str(fd, "mode", 10) === "replace" ? "replace" : "upsert";
  if (!isFile(file)) return { error: "Choose a CSV file to import." };
  if (file.size > 1024 * 1024) return { error: "The CSV file is larger than 1 MB." };
  const text = await file.text();
  const rows = parseCsv(text);
  if (rows.length < 2) return { error: "The file has no data rows." };
  const header = rows[0].map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  const col = (n: string) => header.indexOf(n);
  if (col("district") < 0 || col("name") < 0) return { error: "The header row must include at least “district” and “name”." };
  if (rows.length > 2001) return { error: "Import at most 2,000 rows at a time." };

  const records: (z.infer<typeof schema> & { showPhone: boolean; adminDistrict: string | null })[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const get = (n: string) => (col(n) >= 0 ? (r[col(n)] ?? "").trim() : "");
    const regionRaw = get("region").toUpperCase().replace(/\s+/g, "_");
    const parsed = schema.safeParse({
      serial: get("serial") ? Number(get("serial")) : null,
      district: get("district").replace(/\s+/g, " ").toUpperCase(),
      districtTa: get("district_ta") || null,
      name: get("name"),
      phones: get("phones") || get("phone"),
      region: regionRaw === "PUDUCHERRY" || regionRaw === "KARAIKAL" ? "PUDUCHERRY" : "TAMIL_NADU",
      notes: get("notes") || null,
    });
    if (!parsed.success) return { error: `Row ${i + 1}: ${parsed.error.issues[0].message}` };
    const show = ["1", "true", "yes", "y"].includes(get("show_phone").toLowerCase());
    const adminDistrict = districtByKey(get("admin_district"))?.key ?? unitToDistrict(parsed.data.district);
    records.push({
      ...parsed.data,
      districtTa: parsed.data.districtTa ?? unitToTamil(parsed.data.district),
      adminDistrict,
      phones: normPhones(parsed.data.phones),
      showPhone: show,
    });
  }

  let created = 0;
  let updated = 0;
  try {
    await db.$transaction(async (tx) => {
      if (mode === "replace") await tx.organiser.deleteMany();
      const existing = mode === "replace" ? [] : await tx.organiser.findMany();
      for (const rec of records) {
        const match = existing.find((e) => e.district.toUpperCase() === rec.district);
        if (match) {
          await tx.organiser.update({ where: { id: match.id }, data: rec });
          updated++;
        } else {
          await tx.organiser.create({ data: rec });
          created++;
        }
      }
    });
  } catch (e) {
    console.error(e);
    return { error: "The import failed and no changes were made." };
  }
  await audit(user.id, "import", "Organiser", `CSV import (${mode}): ${created} added, ${updated} updated`);
  return { ok: `Import complete: ${created} added, ${updated} updated${mode === "replace" ? " (existing records replaced)" : ""}.` };
}
