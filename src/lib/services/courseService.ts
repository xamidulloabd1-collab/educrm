import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { Course } from "@/types";
export const listCourses = () => db.courses.toArray();
export async function createCourse(data: Omit<Course, "id" | "createdAt" | "updatedAt">): Promise<Course> {
  const now = Date.now(); const c: Course = { ...data, id: uid("crs"), createdAt: now, updatedAt: now };
  await db.courses.add(c); return c;
}
export async function updateCourse(id: string, patch: Partial<Course>) { await db.courses.update(id, { ...patch, updatedAt: Date.now() }); }
