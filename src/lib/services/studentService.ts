import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import { log } from "./auditService";
import type { Student } from "@/types";
export const listStudents = () => db.students.toArray();
export const getStudent = (id: string) => db.students.get(id);
export async function createStudent(data: Omit<Student, "id" | "createdAt" | "updatedAt" | "studentCode"> & { studentCode?: string }): Promise<Student> {
  const all = await db.students.toArray();
  const dup = all.find(s => s.fullName.trim().toLowerCase() === data.fullName.trim().toLowerCase() && (s.phone || "") === (data.phone || ""));
  if (dup) throw new Error("Bunday o'quvchi allaqachon mavjud");
  const now = Date.now();
  const s: Student = { ...data, id: uid("stu"), studentCode: data.studentCode || `STU-${String(all.length + 1).padStart(4, "0")}`, createdAt: now, updatedAt: now };
  await db.students.add(s); await log("student", s.id, "create", s.fullName); return s;
}
export async function updateStudent(id: string, patch: Partial<Student>) {
  await db.students.update(id, { ...patch, updatedAt: Date.now() }); await log("student", id, "update");
}
export async function archiveStudent(id: string) {
  await db.students.update(id, { status: "archived", updatedAt: Date.now() }); await log("student", id, "archive");
}
export async function deleteStudent(id: string) { await db.students.delete(id); await log("student", id, "delete"); }
