import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { CommunicationRecord } from "@/types";
export const listCommunications = () => db.communications.toArray();
export async function createCommunication(data: Omit<CommunicationRecord, "id" | "createdAt">): Promise<CommunicationRecord> {
  const c: CommunicationRecord = { ...data, id: uid("com"), createdAt: Date.now() }; await db.communications.add(c); return c;
}
