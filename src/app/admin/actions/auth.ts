"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import {
  clientIp,
  createSession,
  destroySession,
  getCurrentUser,
  hashPassword,
  passwordProblem,
  randomToken,
  requireUser,
  sha256,
  verifyPassword,
} from "@/lib/auth";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/ratelimit";
import { sendMail } from "@/lib/mail";
import { str, type FormState } from "@/lib/admin-form";

const LOCK_AFTER = 5;
const LOCK_MINUTES = 15;
// Used so that unknown e-mails take as long as known ones.
const DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO3s2QH0p7LcZxV0E0rS6d0R4cX0b8A3e";

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email", 200).toLowerCase();
  const password = String(fd.get("password") ?? "").slice(0, 200);
  const ip = await clientIp();
  if (!rateLimit(`login:${ip}`, 20, 15 * 60_000) || !rateLimit(`login:${ip}:${email}`, 8, 15 * 60_000)) {
    return { error: "Too many sign-in attempts. Please wait 15 minutes and try again." };
  }
  if (!email || !password) return { error: "Enter your email address and password." };

  const user = await db.user.findUnique({ where: { email } });
  if (!user) {
    await verifyPassword(password, DUMMY_HASH);
    return { error: "The email address or password is incorrect." };
  }
  if (user.lockedUntil && user.lockedUntil > new Date()) {
    return { error: `This account is temporarily locked after repeated failed sign-ins. Try again after ${LOCK_MINUTES} minutes.` };
  }
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok || !user.active) {
    const failed = user.failedLogins + 1;
    await db.user.update({
      where: { id: user.id },
      data: { failedLogins: failed, lockedUntil: failed >= LOCK_AFTER ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null },
    });
    await audit(user.id, "login.failed", "User", `Failed sign-in for ${email}`, user.id);
    return { error: user.active ? "The email address or password is incorrect." : "This account has been deactivated." };
  }
  await db.user.update({ where: { id: user.id }, data: { failedLogins: 0, lockedUntil: null, lastLoginAt: new Date() } });
  // Clean up expired sessions while we are here.
  await db.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await createSession(user.id);
  await audit(user.id, "login", "User", `Signed in`, user.id);
  redirect("/admin");
}

export async function logout() {
  const user = await getCurrentUser();
  if (user) await audit(user.id, "logout", "User", "Signed out", user.id);
  await destroySession();
  redirect("/admin/login");
}

async function issueResetLink(userId: string) {
  const token = randomToken();
  await db.passwordResetToken.create({ data: { userId, tokenHash: sha256(token), expiresAt: new Date(Date.now() + 60 * 60_000) } });
  return `${process.env.SITE_URL || "http://localhost:3000"}/admin/reset-password?token=${token}`;
}

export async function requestReset(_: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email", 200).toLowerCase();
  const ip = await clientIp();
  const generic = { ok: "If an active account exists for that address, a reset link has been sent. It expires in one hour." };
  if (!rateLimit(`reset:${ip}`, 5, 15 * 60_000)) return generic;
  const user = await db.user.findUnique({ where: { email } });
  if (user && user.active) {
    const link = await issueResetLink(user.id);
    await sendMail(user.email, "DMK Legal Wing — password reset", `A password reset was requested for your administrator account.\n\nSet a new password (link valid for one hour):\n${link}\n\nIf you did not request this, ignore this email.`);
    await audit(user.id, "password.reset_requested", "User", "Password reset requested", user.id);
  }
  return generic;
}

/** Super administrators can issue a reset link for another user and pass it on securely. */
export async function adminIssueReset(_: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireUser("SUPER_ADMIN");
  const id = str(fd, "id", 50);
  const user = await db.user.findUnique({ where: { id } });
  if (!user) return { error: "User not found." };
  const link = await issueResetLink(user.id);
  await audit(admin.id, "password.reset_issued", "User", `Issued reset link for ${user.email}`, user.id);
  return { ok: `Reset link for ${user.email} (valid one hour, single use): ${link}` };
}

export async function resetPassword(_: FormState, fd: FormData): Promise<FormState> {
  const token = str(fd, "token", 200);
  const pw = String(fd.get("password") ?? "");
  const confirm = String(fd.get("confirm") ?? "");
  const row = token ? await db.passwordResetToken.findUnique({ where: { tokenHash: sha256(token) } }) : null;
  if (!row || row.usedAt || row.expiresAt < new Date()) return { error: "This reset link is invalid or has expired. Request a new one." };
  if (pw !== confirm) return { error: "The two passwords do not match." };
  const problem = passwordProblem(pw);
  if (problem) return { error: problem };
  await db.$transaction([
    db.user.update({ where: { id: row.userId }, data: { passwordHash: await hashPassword(pw), failedLogins: 0, lockedUntil: null } }),
    db.passwordResetToken.update({ where: { id: row.id }, data: { usedAt: new Date() } }),
    db.session.deleteMany({ where: { userId: row.userId } }),
  ]);
  await audit(row.userId, "password.reset", "User", "Password reset via link", row.userId);
  redirect("/admin/login?reset=1");
}

export async function changeOwnPassword(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("EDITOR");
  const current = String(fd.get("current") ?? "");
  const pw = String(fd.get("password") ?? "");
  const full = await db.user.findUniqueOrThrow({ where: { id: user.id } });
  if (!(await verifyPassword(current, full.passwordHash))) return { error: "Your current password is incorrect." };
  if (pw !== String(fd.get("confirm") ?? "")) return { error: "The two new passwords do not match." };
  const problem = passwordProblem(pw);
  if (problem) return { error: problem };
  await db.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(pw) } });
  await audit(user.id, "password.changed", "User", "Changed own password", user.id);
  return { ok: "Your password has been changed." };
}
