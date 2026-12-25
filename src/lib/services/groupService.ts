import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { Group } from "@/types";
export const listGroups = () => db.groups.toArray();
export const getGroup = (id: string) => db.groups.get(id);
export async function groupOccupancy(groupId: string): Promise<number> { return db.students.where("groupId").equals(groupId).count(); }
export async function createGroup(data: Omit<Group, "id" | "createdAt" | "updatedAt">): Promise<Group> {
  const now = Date.now(); const g: Group = { ...data, id: uid("grp"), createdAt: now, updatedAt: now };
  await db.groups.add(g); return g;
}
export async function updateGroup(id: string, patch: Partial<Group>) { await db.groups.update(id, { ...patch, updatedAt: Date.now() }); }
export async function enrollStudent(groupId: string, studentId: string) {
  const g = await db.groups.get(groupId); if (!g) throw new Error("Guruh topilmadi");
  const occ = await groupOccupancy(groupId); if (occ >= g.capacity) throw new Error("Guruh sig'imi to'lgan");
  await db.students.update(studentId, { groupId, updatedAt: Date.now() });
}
