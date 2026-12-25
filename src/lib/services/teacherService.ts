import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { Teacher } from "@/types";
export const listTeachers = () => db.teachers.toArray();
export const getTeacher = (id: string) => db.teachers.get(id);
export async function createTeacher(data: Omit<Teacher, "id" | "createdAt" | "updatedAt">): Promise<Teacher> {
  const now = Date.now(); const t: Teacher = { ...data, id: uid("tea"), createdAt: now, updatedAt: now };
  await db.teachers.add(t); return t;
}
export async function updateTeacher(id: string, patch: Partial<Teacher>) { await db.teachers.update(id, { ...patch, updatedAt: Date.now() }); }
