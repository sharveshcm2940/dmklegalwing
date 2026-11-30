import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

// Local-disk storage. In production mount STORAGE_DIR on a persistent volume, or replace
// these three functions with an S3 / GCS adapter — callers only use the returned URL.
export const STORAGE_ROOT = path.resolve(process.cwd(), process.env.STORAGE_DIR || "./storage");

export const IMAGE_MAX_BYTES = 10 * 1024 * 1024;
export const PDF_MAX_BYTES = 25 * 1024 * 1024;

export class UploadError extends Error {}

function sniff(buf: Buffer): "jpeg" | "png" | "webp" | "pdf" | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return "webp";
  if (buf.subarray(0, 5).toString("ascii") === "%PDF-") return "pdf";
  return null;
}

function datedDir(kind: string) {
  const d = new Date();
  return path.join(kind, String(d.getFullYear()), String(d.getMonth() + 1).padStart(2, "0"));
}

export function isFile(v: FormDataEntryValue | null): v is File {
  return !!v && typeof v === "object" && "arrayBuffer" in v && (v as File).size > 0;
}

/** Validates by magic bytes, strips metadata and re-encodes to WebP. */
export async function saveImage(file: File) {
  if (file.size > IMAGE_MAX_BYTES) throw new UploadError(`"${file.name}" is larger than 10 MB.`);
  const buf = Buffer.from(await file.arrayBuffer());
  const kind = sniff(buf);
  if (kind !== "jpeg" && kind !== "png" && kind !== "webp")
    throw new UploadError(`"${file.name}" is not a JPEG, PNG or WebP image.`);
  let out: { data: Buffer; info: { width: number; height: number } };
  try {
    out = await sharp(buf, { limitInputPixels: 80_000_000 })
      .rotate()
      .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new UploadError(`"${file.name}" could not be read as an image.`);
  }
  const rel = path.join(datedDir("images"), `${crypto.randomBytes(12).toString("hex")}.webp`);
  await fs.mkdir(path.join(STORAGE_ROOT, path.dirname(rel)), { recursive: true });
  await fs.writeFile(path.join(STORAGE_ROOT, rel), out.data);
  return { url: "/media/" + rel.split(path.sep).join("/"), width: out.info.width, height: out.info.height };
}

export async function savePdf(file: File) {
  if (file.size > PDF_MAX_BYTES) throw new UploadError(`"${file.name}" is larger than 25 MB.`);
  const buf = Buffer.from(await file.arrayBuffer());
  if (sniff(buf) !== "pdf") throw new UploadError(`"${file.name}" is not a PDF document.`);
  const base =
    file.name
      .replace(/\.pdf$/i, "")
      .normalize("NFKD")
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "document";
  const rel = path.join(datedDir("documents"), `${base}-${crypto.randomBytes(6).toString("hex")}.pdf`);
  await fs.mkdir(path.join(STORAGE_ROOT, path.dirname(rel)), { recursive: true });
  await fs.writeFile(path.join(STORAGE_ROOT, rel), buf);
  return { url: "/media/" + rel.split(path.sep).join("/"), size: buf.length, fileName: file.name.slice(0, 200) };
}

export async function deleteStored(url?: string | null) {
  if (!url || !url.startsWith("/media/")) return;
  const full = path.resolve(STORAGE_ROOT, url.slice("/media/".length));
  if (!full.startsWith(STORAGE_ROOT + path.sep)) return;
  await fs.unlink(full).catch(() => undefined);
}
