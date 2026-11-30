// Helpers shared by admin server actions.

export type FormState = { error?: string; ok?: string };

export const str = (fd: FormData, k: string, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);
export const optStr = (fd: FormData, k: string, max = 500) => str(fd, k, max) || null;
export const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true" || fd.get(k) === "1";
export const int = (fd: FormData, k: string, d = 0) => {
  const n = parseInt(String(fd.get(k) ?? ""), 10);
  return Number.isFinite(n) ? n : d;
};

/** "YYYY-MM-DD" -> Date at IST midnight */
export function dateFromInput(v: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const d = new Date(`${v}T00:00:00+05:30`);
  return isNaN(d.getTime()) ? null : d;
}
/** "YYYY-MM-DDTHH:mm" (IST) -> Date */
export function dateTimeFromInput(v: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) return null;
  const d = new Date(`${v}:00+05:30`);
  return isNaN(d.getTime()) ? null : d;
}

const IST = 5.5 * 3600_000;
export const toDateInput = (d?: Date | null) => (d ? new Date(d.getTime() + IST).toISOString().slice(0, 10) : "");
export const toDateTimeInput = (d?: Date | null) => (d ? new Date(d.getTime() + IST).toISOString().slice(0, 16) : "");

export function isRedirect(e: unknown) {
  return typeof e === "object" && e !== null && "digest" in e && String((e as { digest: unknown }).digest).startsWith("NEXT_REDIRECT");
}
