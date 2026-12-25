import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { AuditLog } from "@/types";
export async function log(entity: string, entityId: string, action: string, details?: string) {
  const entry: AuditLog = { id: uid("audit"), entity, entityId, action, details, createdAt: Date.now() };
  await db.auditLogs.add(entry);
}
