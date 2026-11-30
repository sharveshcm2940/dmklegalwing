import type { Lang } from "./i18n";

export function formatDate(d: Date | string | null | undefined, lang: Lang = "en", opts?: Intl.DateTimeFormatOptions) {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat(lang === "ta" ? "ta-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
    ...opts,
  }).format(date);
}

export function slugify(s: string) {
  const base = s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .slice(0, 70);
  return base || "item";
}

export function fileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** "CHENNAI NORTH EAST" -> "Chennai North East" */
export function titleCase(s: string) {
  return s.toLowerCase().replace(/(^|[\s/(-])([a-z])/g, (_, a, b) => a + b.toUpperCase());
}

export function splitPhones(s: string) {
  return s
    .split(/[,/]/)
    .map((p) => p.replace(/[^\d+]/g, ""))
    .filter(Boolean);
}

export function formatPhone(p: string) {
  const d = p.replace(/\D/g, "");
  return d.length === 10 ? `${d.slice(0, 5)} ${d.slice(5)}` : p;
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function inline(s: string) {
  return escapeHtml(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, (_m, text, href) => {
      const ext = href.startsWith("http");
      return `<a href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
    });
}

/**
 * Minimal, safe rich-text renderer for article bodies. All input is HTML-escaped first.
 * Supports: blank-line paragraphs, "## " / "### " headings, "> " quotes, "- " lists,
 * **bold**, *italic* and [links](https://...).
 */
export function renderRichText(src: string) {
  const blocks = src.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return blocks
    .map((block) => {
      const b = block.trim();
      if (!b) return "";
      if (b.startsWith("### ")) return `<h3>${inline(b.slice(4))}</h3>`;
      if (b.startsWith("## ")) return `<h2>${inline(b.slice(3))}</h2>`;
      if (b.split("\n").every((l) => l.startsWith("> ")))
        return `<blockquote>${b.split("\n").map((l) => inline(l.slice(2))).join("<br>")}</blockquote>`;
      if (b.split("\n").every((l) => /^[-*] /.test(l)))
        return `<ul>${b.split("\n").map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
      return `<p>${b.split("\n").map(inline).join("<br>")}</p>`;
    })
    .join("\n");
}

export function excerpt(s: string, n = 180) {
  const plain = s.replace(/[#>*_\[\]()]/g, "").replace(/\s+/g, " ").trim();
  return plain.length > n ? plain.slice(0, n).replace(/\s+\S*$/, "") + "…" : plain;
}
