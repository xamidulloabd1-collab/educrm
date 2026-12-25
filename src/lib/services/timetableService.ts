import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { Lesson } from "@/types";
export const listLessons = () => db.lessons.toArray();
export const getLesson = (id: string) => db.lessons.get(id);
function overlaps(aS: string, aE: string, bS: string, bE: string) { return aS < bE && bS < aE; }
export async function detectConflicts(c: Omit<Lesson, "id" | "createdAt" | "updatedAt">): Promise<string[]> {
  const warnings: string[] = []; const all = await db.lessons.where("date").equals(c.date).toArray();
  for (const l of all) {
    if (!overlaps(c.startTime, c.endTime, l.startTime, l.endTime)) continue;
    if (c.teacherId && l.teacherId === c.teacherId) warnings.push(`O'qituvchi band: ${l.startTime}-${l.endTime}`);
    if (c.classroom && l.classroom === c.classroom) warnings.push(`Xona band: ${l.classroom}`);
    if (l.groupId === c.groupId) warnings.push(`Guruh band: ${l.startTime}-${l.endTime}`);
  }
  return warnings;
}
export async function createLesson(data: Omit<Lesson, "id" | "createdAt" | "updatedAt">): Promise<{ lesson: Lesson; warnings: string[] }> {
  const warnings = await detectConflicts(data); const now = Date.now();
  const l: Lesson = { ...data, id: uid("les"), createdAt: now, updatedAt: now };
  await db.lessons.add(l); return { lesson: l, warnings };
}
export async function updateLesson(id: string, patch: Partial<Lesson>) { await db.lessons.update(id, { ...patch, updatedAt: Date.now() }); }
