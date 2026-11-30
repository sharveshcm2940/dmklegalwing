import fs from "node:fs/promises";
import path from "node:path";
import { STORAGE_ROOT } from "@/lib/storage";

const TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".pdf": "application/pdf",
};

export async function GET(req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path;
  if (parts.some((p) => p === ".." || p.includes("\\") || p.startsWith("."))) return new Response("Not found", { status: 404 });
  const full = path.resolve(STORAGE_ROOT, ...parts);
  if (!full.startsWith(STORAGE_ROOT + path.sep)) return new Response("Not found", { status: 404 });
  const ext = path.extname(full).toLowerCase();
  const type = TYPES[ext];
  if (!type) return new Response("Not found", { status: 404 });
  try {
    const data = await fs.readFile(full);
    const download = new URL(req.url).searchParams.has("download");
    const headers: Record<string, string> = {
      "Content-Type": type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    };
    if (ext === ".pdf") {
      headers["Content-Disposition"] = `${download ? "attachment" : "inline"}; filename="${path.basename(full)}"`;
      headers["Content-Security-Policy"] = "sandbox";
    }
    return new Response(new Uint8Array(data), { headers });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
