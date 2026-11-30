"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "node:crypto";
import { z } from "zod";
import { db } from "@/lib/db";
import { LANG_COOKIE } from "@/lib/i18n";
import { rateLimit } from "@/lib/ratelimit";
import { clientIp } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { mailConfigured, sendMail } from "@/lib/mail";

function safeBack(v: FormDataEntryValue | null) {
  const s = typeof v === "string" ? v : "/";
  return s.startsWith("/") && !s.startsWith("//") && !s.startsWith("/admin") ? s : "/";
}

export async function setLanguage(formData: FormData) {
  const lang = formData.get("lang") === "ta" ? "ta" : "en";
  const jar = await cookies();
  jar.set(LANG_COOKIE, lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  redirect(safeBack(formData.get("back")));
}

// ---------- Contact form ----------

const SECRET = process.env.APP_SECRET || crypto.createHash("sha256").update(process.env.DATABASE_URL || "dmk").digest("hex");

export async function formToken() {
  const ts = Date.now().toString();
  const sig = crypto.createHmac("sha256", SECRET).update(ts).digest("hex").slice(0, 32);
  return `${ts}.${sig}`;
}

function tokenValid(token: string) {
  const [ts, sig] = token.split(".");
  if (!ts || !sig) return false;
  const expect = crypto.createHmac("sha256", SECRET).update(ts).digest("hex").slice(0, 32);
  if (sig.length !== expect.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return false;
  const age = Date.now() - Number(ts);
  return age > 3000 && age < 1000 * 60 * 60 * 3; // filled by a human, not a stale page
}

const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name.").max(120),
    email: z.string().trim().max(200).email("Please enter a valid email address.").optional().or(z.literal("")),
    phone: z
      .string()
      .trim()
      .max(20)
      .regex(/^[+\d\s-]*$/, "Phone number may contain digits, spaces, + and - only.")
      .optional()
      .or(z.literal("")),
    category: z.string().trim().min(1).max(80),
    subject: z.string().trim().min(3, "Please add a subject.").max(200),
    message: z.string().trim().min(10, "Please write a little more (10 characters or more).").max(5000),
  })
  .refine((d) => d.email || d.phone, { message: "Please give an email address or a phone number.", path: ["email"] });

export type ContactState = { ok?: boolean; error?: string; fields?: Record<string, string> };

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(["name", "email", "phone", "category", "subject", "message"].map((k) => [k, String(formData.get(k) ?? "")]));
  // Honeypot: real visitors never see this field.
  if (String(formData.get("website") ?? "")) return { ok: true };
  if (!tokenValid(String(formData.get("token") ?? ""))) {
    return { error: "This form expired or was submitted too quickly. Please reload the page and try again.", fields: raw };
  }
  const ip = await clientIp();
  if (!rateLimit(`contact:${ip}`, 5, 10 * 60_000)) {
    return { error: "Too many messages from this connection. Please try again later.", fields: raw };
  }
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Please check the form.", fields: raw };
  const s = await getSettings();
  const category = s.contact.categories.includes(parsed.data.category) ? parsed.data.category : "General enquiry";
  await db.contactMessage.create({
    data: { ...parsed.data, email: parsed.data.email || null, phone: parsed.data.phone || null, category, ip },
  });

  // Notify the office by email when SMTP and an office address are configured.
  // Without SMTP nothing is logged, so enquiries never end up in server logs.
  if (mailConfigured() && s.contact.email) {
    const d = parsed.data;
    try {
      await sendMail(
        s.contact.email,
        `New enquiry: ${d.subject}`,
        [
          `A new message was sent through the website contact form.`,
          ``,
          `Name: ${d.name}`,
          d.email ? `Email: ${d.email}` : null,
          d.phone ? `Phone: ${d.phone}` : null,
          `Regarding: ${category}`,
          `Subject: ${d.subject}`,
          ``,
          d.message,
          ``,
          `— Read and manage all enquiries in the website administration under Messages.`,
        ]
          .filter((l) => l !== null)
          .join("\n"),
        { replyTo: d.email || undefined, logIfUnconfigured: false },
      );
    } catch (e) {
      console.error("contact notification email failed", e);
    }
  }
  return { ok: true };
}
