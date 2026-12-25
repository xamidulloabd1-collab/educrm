import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { AttendanceRecord, AttendanceStatus } from "@/types";
export async function loadLessonStudents(lessonId: string) {
  const lesson = await db.lessons.get(lessonId); if (!lesson) return [];
  return db.students.where("groupId").equals(lesson.groupId).toArray();
}
export async function markAttendance(lessonId: string, studentId: string, status: AttendanceStatus, note?: string) {
  const existing = await db.attendance.where({ lessonId, studentId }).first();
  if (existing) { await db.attendance.update(existing.id, { status, note, updatedAt: Date.now() }); return existing.id; }
  const rec: AttendanceRecord = { id: uid("att"), lessonId, studentId, status, note, recordedAt: Date.now(), updatedAt: Date.now() };
  await db.attendance.add(rec); return rec.id;
}
export const attendanceForStudent = (studentId: string) => db.attendance.where("studentId").equals(studentId).toArray();
export function attendanceRate(records: AttendanceRecord[]): number {
  if (!records.length) return 0;
  return Math.round((records.filter(r => r.status === "present" || r.status === "late").length / records.length) * 100);
}
