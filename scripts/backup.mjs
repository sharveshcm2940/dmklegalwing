// Creates a timestamped backup of the SQLite database and the uploads folder.
// For PostgreSQL production deployments use:  pg_dump "$DATABASE_URL" -Fc -f backups/db-$(date +%F).dump
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const env = fs.existsSync(path.join(root, ".env")) ? fs.readFileSync(path.join(root, ".env"), "utf8") : "";
const dbUrl = process.env.DATABASE_URL || (env.match(/^DATABASE_URL="?([^"\n]+)"?/m) || [])[1] || "file:./dev.db";
const storage = process.env.STORAGE_DIR || (env.match(/^STORAGE_DIR="?([^"\n]+)"?/m) || [])[1] || "./storage";

if (!dbUrl.startsWith("file:")) {
  console.error("DATABASE_URL is not SQLite. Use pg_dump for PostgreSQL backups.");
  process.exit(1);
}

const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const dest = path.join(root, "backups", stamp);
fs.mkdirSync(dest, { recursive: true });
const dbFile = path.resolve(root, "prisma", dbUrl.replace(/^file:/, ""));
fs.copyFileSync(dbFile, path.join(dest, path.basename(dbFile)));
const storageDir = path.resolve(root, storage);
if (fs.existsSync(storageDir)) fs.cpSync(storageDir, path.join(dest, "storage"), { recursive: true });
console.log(`Backup written to ${path.relative(root, dest)}`);
