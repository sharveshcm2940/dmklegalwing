import { db } from "./db";
import { clientIp } from "./auth";

export async function audit(
  userId: string | null,
  action: string,
  entity: string,
  summary: string,
  entityId?: string | null,
) {
  try {
    await db.auditLog.create({
      data: { userId, action, entity, summary: summary.slice(0, 500), entityId: entityId ?? null, ip: await clientIp() },
    });
  } catch (e) {
    console.error("audit log failed", e);
  }
}
