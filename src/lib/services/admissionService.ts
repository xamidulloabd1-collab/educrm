import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { AdmissionLead, LeadStage, Student } from "@/types";
export const listLeads = () => db.leads.toArray();
export async function createLead(data: Omit<AdmissionLead, "id" | "createdAt" | "updatedAt">): Promise<AdmissionLead> {
  const now = Date.now(); const l: AdmissionLead = { ...data, id: uid("lead"), createdAt: now, updatedAt: now };
  await db.leads.add(l); return l;
}
export async function updateLeadStage(id: string, stage: LeadStage) { await db.leads.update(id, { stage, updatedAt: Date.now() }); }
export async function convertLeadToStudent(leadId: string, groupId?: string): Promise<Student> {
  const lead = await db.leads.get(leadId); if (!lead) throw new Error("Lead topilmadi");
  if (lead.convertedStudentId) throw new Error("Allaqachon o'quvchiga aylantirilgan");
  const existing = await db.students.toArray();
  const dup = existing.find(s => s.fullName.toLowerCase() === lead.fullName.toLowerCase() && (s.phone || "") === (lead.phone || ""));
  if (dup) throw new Error("Bunday o'quvchi allaqachon mavjud");
  const now = Date.now();
  const s: Student = { id: uid("stu"), studentCode: `STU-${String(existing.length + 1).padStart(4, "0")}`, fullName: lead.fullName, phone: lead.phone, courseId: lead.courseId, groupId, enrollmentDate: new Date().toISOString().slice(0, 10), status: "active", notes: lead.notes, createdAt: now, updatedAt: now };
  await db.students.add(s); await db.leads.update(leadId, { stage: "enrolled", convertedStudentId: s.id, updatedAt: now }); return s;
}
