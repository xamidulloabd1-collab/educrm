import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { Parent } from "@/types";
export const listParents = () => db.parents.toArray();
export const getParent = (id: string) => db.parents.get(id);
export async function createParent(data: Omit<Parent, "id" | "createdAt" | "updatedAt">): Promise<Parent> {
  const now = Date.now(); const p: Parent = { ...data, id: uid("par"), createdAt: now, updatedAt: now };
  await db.parents.add(p); return p;
}
export async function updateParent(id: string, patch: Partial<Parent>) { await db.parents.update(id, { ...patch, updatedAt: Date.now() }); }
export async function linkStudentToParent(parentId: string, studentId: string) {
  const p = await db.parents.get(parentId); if (!p) return;
  if (!p.studentIds.includes(studentId)) await db.parents.update(parentId, { studentIds: [...p.studentIds, studentId], updatedAt: Date.now() });
  await db.students.update(studentId, { parentId, updatedAt: Date.now() });
}
