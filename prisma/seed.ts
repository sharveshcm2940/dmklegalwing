import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { organisers } from "./data/organisers";
import { leaders, portraits } from "./data/leadership";
import { defaultSettings } from "../src/lib/settings-defaults";
import { unitToDistrict, unitToTamil } from "../src/lib/districts";

const prisma = new PrismaClient();

async function main() {
  // Administrator
  const email = (process.env.SEED_ADMIN_EMAIL || "").toLowerCase().trim();
  const password = process.env.SEED_ADMIN_PASSWORD || "";
  if (!email || password.length < 12) {
    throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD (12+ characters) in .env before seeding.");
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) {
    await prisma.user.create({
      data: { email, name: "Site Administrator", role: "SUPER_ADMIN", passwordHash: await bcrypt.hash(password, 12) },
    });
    console.log(`Created super administrator ${email}`);
  }

  // Settings (only missing keys — never overwrite edits)
  for (const [key, value] of Object.entries(defaultSettings)) {
    await prisma.setting.upsert({ where: { key }, update: {}, create: { key, value: JSON.stringify(value) } });
  }

  // District organisers
  if ((await prisma.organiser.count()) === 0) {
    await prisma.organiser.createMany({
      data: organisers.map((o) => ({
        serial: o.serial,
        district: o.district,
        name: o.name,
        phones: o.phones.join(", "),
        region: o.region,
        adminDistrict: unitToDistrict(o.district),
        notes: o.notes ?? null,
        showPhone: true, // publication approved by the site owner, 27 Nov 2026
      })),
    });
    console.log(`Imported ${organisers.length} district organisers`);
  }

  // Map placement and Tamil unit names for records that lack them (never overwrites edits)
  for (const o of await prisma.organiser.findMany({ where: { OR: [{ adminDistrict: null }, { districtTa: null }] } })) {
    await prisma.organiser.update({
      where: { id: o.id },
      data: { adminDistrict: o.adminDistrict ?? unitToDistrict(o.district), districtTa: o.districtTa ?? unitToTamil(o.district) },
    });
  }

  // Legal Wing office-bearers
  if ((await prisma.leader.count()) === 0) {
    let i = 0;
    for (const l of leaders) {
      await prisma.leader.create({ data: { ...l, sortOrder: i++, showPhone: true } });
    }
    console.log(`Imported ${leaders.length} office-bearers`);
  }

  // Homepage portraits
  if ((await prisma.portrait.count()) === 0) {
    let i = 0;
    for (const p of portraits) {
      await prisma.portrait.create({ data: { ...p, sortOrder: i++ } });
    }
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
