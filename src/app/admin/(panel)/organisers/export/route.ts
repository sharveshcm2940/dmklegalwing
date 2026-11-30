import { db } from "@/lib/db";
import { getCurrentUser, hasRole, AREA_ROLE } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { toCsv } from "@/lib/csv";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || !hasRole(user.role, AREA_ROLE.organisers)) return new Response("Forbidden", { status: 403 });
  const rows = await db.organiser.findMany({ orderBy: [{ serial: "asc" }, { district: "asc" }] });
  const csv = toCsv([
    ["serial", "district", "name", "phones", "region", "show_phone", "district_ta", "notes", "admin_district"],
    ...rows.map((o) => [o.serial, o.district, o.name, o.phones, o.region, o.showPhone ? "yes" : "no", o.districtTa, o.notes, o.adminDistrict]),
  ]);
  await audit(user.id, "export", "Organiser", `Exported ${rows.length} organiser records`);
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="district-organisers-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
