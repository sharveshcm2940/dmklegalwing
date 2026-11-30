"use server";

import { redirect } from "next/navigation";
import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, AREA_ROLE, hashPassword, passwordProblem } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { getSettings, saveSetting } from "@/lib/settings";
import { saveImage, isFile, UploadError } from "@/lib/storage";
import { str, bool, isRedirect, type FormState } from "@/lib/admin-form";

// ---------- Messages ----------

export async function updateMessage(fd: FormData) {
  const user = await requireUser(AREA_ROLE.messages);
  const id = str(fd, "id", 40);
  const op = str(fd, "op", 20);
  if (op === "delete") {
    await db.contactMessage.delete({ where: { id } }).catch(() => null);
    await audit(user.id, "delete", "ContactMessage", "Deleted a contact message", id);
  } else if (["NEW", "READ", "ARCHIVED"].includes(op)) {
    await db.contactMessage.update({ where: { id }, data: { status: op } }).catch(() => null);
  }
  redirect(`/admin/messages${str(fd, "back", 30) ? `?view=${str(fd, "back", 30)}` : ""}`);
}

// ---------- Settings ----------

const url = z.string().max(300).refine((v) => !v || /^https:\/\//.test(v), "Links must start with https://");
const internalOrHttps = (v: string) => !v || v.startsWith("/") || /^https:\/\//.test(v);

export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(AREA_ROLE.settings);
  const section = str(fd, "section", 30);
  const s = await getSettings();
  const t = (k: string, max = 2000) => str(fd, k, max);
  try {
    switch (section) {
      case "site": {
        let logo = s.site.logo;
        const file = fd.get("logo");
        if (isFile(file)) logo = (await saveImage(file)).url;
        await saveSetting("site", {
          ...s.site,
          nameEn: t("nameEn", 80) || s.site.nameEn,
          nameTa: t("nameTa", 80) || s.site.nameTa,
          fullNameEn: t("fullNameEn", 160),
          fullNameTa: t("fullNameTa", 200),
          seoDescriptionEn: t("seoDescriptionEn", 300),
          seoDescriptionTa: t("seoDescriptionTa", 500),
          defaultLang: t("defaultLang", 2) === "ta" ? "ta" : "en",
          tamilEnabled: bool(fd, "tamilEnabled"),
          logo,
        });
        break;
      }
      case "hero": {
        const primaryHref = t("primaryHref", 200);
        const secondaryHref = t("secondaryHref", 200);
        if (!internalOrHttps(primaryHref) || !internalOrHttps(secondaryHref)) return { error: "Button links must start with / or https://" };
        await saveSetting("hero", {
          kickerEn: t("kickerEn", 120),
          kickerTa: t("kickerTa", 200),
          headlineEn: t("headlineEn", 120) || s.hero.headlineEn,
          headlineTa: t("headlineTa", 200),
          introEn: t("introEn", 500),
          introTa: t("introTa", 800),
          primaryLabelEn: t("primaryLabelEn", 60),
          primaryLabelTa: t("primaryLabelTa", 100),
          primaryHref,
          secondaryLabelEn: t("secondaryLabelEn", 60),
          secondaryLabelTa: t("secondaryLabelTa", 100),
          secondaryHref,
        });
        break;
      }
      case "announcement": {
        const items = [];
        for (let i = 0; i < 5; i++) {
          const textEn = t(`a${i}_en`, 240);
          const textTa = t(`a${i}_ta`, 400);
          const href = t(`a${i}_href`, 200);
          if (!internalOrHttps(href)) return { error: `Announcement ${i + 1}: links must start with / or https://` };
          if (textEn || textTa) items.push({ textEn, textTa, href });
        }
        await saveSetting("announcement", { enabled: bool(fd, "enabled"), items });
        break;
      }
      case "about": {
        const keys = Object.keys(s.about) as (keyof typeof s.about)[];
        const next = { ...s.about };
        for (const k of keys) next[k] = t(k, 6000);
        await saveSetting("about", next);
        break;
      }
      case "contact": {
        const email = t("email", 200);
        if (email && !z.string().email().safeParse(email).success) return { error: "Enter a valid contact email address." };
        const map = t("mapEmbedUrl", 1500);
        if (map && !/^https:\/\/(www\.)?google\.com\/maps\/embed\?/.test(map)) return { error: "The map must be a Google Maps embed link (https://www.google.com/maps/embed?…)." };
        const categories = t("categories", 2000)
          .split("\n")
          .map((c) => c.trim())
          .filter(Boolean)
          .slice(0, 15);
        await saveSetting("contact", {
          addressEn: t("addressEn", 600),
          addressTa: t("addressTa", 900),
          phone: t("phone", 40),
          email,
          hoursEn: t("hoursEn", 200),
          hoursTa: t("hoursTa", 300),
          mapEmbedUrl: map,
          categories: categories.length ? categories : s.contact.categories,
        });
        const social = { facebook: t("facebook", 300), x: t("x", 300), instagram: t("instagram", 300), youtube: t("youtube", 300) };
        for (const [k, v] of Object.entries(social)) if (!url.safeParse(v).success) return { error: `${k}: links must start with https://` };
        await saveSetting("social", social);
        break;
      }
      case "footer": {
        await saveSetting("footer", {
          blurbEn: t("blurbEn", 400),
          blurbTa: t("blurbTa", 600),
          copyrightEn: t("copyrightEn", 200),
          copyrightTa: t("copyrightTa", 300),
        });
        break;
      }
      default:
        return { error: "Unknown settings section." };
    }
    await audit(user.id, "update", "Setting", `Updated website settings: ${section}`, section);
    redirect(`/admin/settings?tab=${section}&saved=1`);
  } catch (e) {
    if (isRedirect(e)) throw e;
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "Settings could not be saved." };
  }
}

export async function createBackup(_: FormState): Promise<FormState> {
  const user = await requireUser("SUPER_ADMIN");
  const dbUrl = process.env.DATABASE_URL || "";
  if (!dbUrl.startsWith("file:")) {
    return { error: "In-app backup is available for the SQLite database only. For PostgreSQL use pg_dump (see README)." };
  }
  const src = path.resolve(process.cwd(), "prisma", dbUrl.replace(/^file:/, ""));
  const dir = path.resolve(process.cwd(), "backups");
  await fs.mkdir(dir, { recursive: true });
  const name = `db-${new Date().toISOString().replace(/[:.]/g, "-")}.sqlite`;
  // VACUUM INTO produces a consistent snapshot even while the site is running.
  await db.$executeRawUnsafe(`VACUUM INTO '${path.join(dir, name).replace(/'/g, "''")}'`).catch(async () => fs.copyFile(src, path.join(dir, name)));
  await audit(user.id, "backup", "System", `Created database backup ${name}`);
  return { ok: `Backup written to backups/${name}. Copy it off the server regularly together with the storage/ folder.` };
}

// ---------- Users ----------

const ROLES = ["SUPER_ADMIN", "ADMIN", "EDITOR"] as const;

export async function createUser(_: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireUser("SUPER_ADMIN");
  const parsed = z
    .object({ name: z.string().min(2).max(120), email: z.string().email().max(200), role: z.enum(ROLES) })
    .safeParse({ name: str(fd, "name", 120), email: str(fd, "email", 200).toLowerCase(), role: str(fd, "role", 20) });
  if (!parsed.success) return { error: "Enter a name, a valid email address and a role." };
  const pw = String(fd.get("password") ?? "");
  const problem = passwordProblem(pw);
  if (problem) return { error: problem };
  if (await db.user.findUnique({ where: { email: parsed.data.email } })) return { error: "A user with that email already exists." };
  const u = await db.user.create({ data: { ...parsed.data, passwordHash: await hashPassword(pw) } });
  await audit(admin.id, "create", "User", `Created ${u.role.toLowerCase()} account ${u.email}`, u.id);
  return { ok: `Account created for ${u.email}. Share the temporary password securely and ask them to change it under My account.` };
}

export async function updateUser(fd: FormData) {
  const admin = await requireUser("SUPER_ADMIN");
  const id = str(fd, "id", 40);
  const op = str(fd, "op", 20);
  const u = await db.user.findUnique({ where: { id } });
  if (!u) redirect("/admin/users");
  if (u.id === admin.id && op !== "role") redirect("/admin/users?msg=self");
  if (op === "role") {
    const role = str(fd, "role", 20);
    if (!ROLES.includes(role as (typeof ROLES)[number])) redirect("/admin/users");
    if (u.id === admin.id && role !== "SUPER_ADMIN") redirect("/admin/users?msg=self");
    await db.user.update({ where: { id }, data: { role } });
    await audit(admin.id, "role", "User", `Changed role of ${u.email} to ${role}`, id);
  } else if (op === "toggle") {
    await db.user.update({ where: { id }, data: { active: !u.active } });
    if (u.active) await db.session.deleteMany({ where: { userId: id } });
    await audit(admin.id, u.active ? "deactivate" : "activate", "User", `${u.active ? "Deactivated" : "Activated"} ${u.email}`, id);
  } else if (op === "unlock") {
    await db.user.update({ where: { id }, data: { failedLogins: 0, lockedUntil: null } });
    await audit(admin.id, "unlock", "User", `Unlocked ${u.email}`, id);
  } else if (op === "signout") {
    await db.session.deleteMany({ where: { userId: id } });
    await audit(admin.id, "signout", "User", `Signed out all sessions of ${u.email}`, id);
  } else if (op === "delete") {
    await db.user.delete({ where: { id } });
    await audit(admin.id, "delete", "User", `Deleted account ${u.email}`, id);
  }
  redirect("/admin/users?msg=updated");
}
