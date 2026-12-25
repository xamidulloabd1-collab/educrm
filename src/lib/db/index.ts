import Dexie, { type Table } from "dexie";
import type { Organization, Student, Parent, Teacher, Course, Group, Lesson, AttendanceRecord, AdmissionLead, PaymentTransaction, StudentCharge, AcademicAssessment, AcademicResult, CommunicationRecord, AuditLog } from "@/types";

export class EduCRMDatabase extends Dexie {
  organizations!: Table<Organization, string>;
  students!: Table<Student, string>;
  parents!: Table<Parent, string>;
  teachers!: Table<Teacher, string>;
  courses!: Table<Course, string>;
  groups!: Table<Group, string>;
  lessons!: Table<Lesson, string>;
  attendance!: Table<AttendanceRecord, string>;
  leads!: Table<AdmissionLead, string>;
  payments!: Table<PaymentTransaction, string>;
  charges!: Table<StudentCharge, string>;
  assessments!: Table<AcademicAssessment, string>;
  results!: Table<AcademicResult, string>;
  communications!: Table<CommunicationRecord, string>;
  auditLogs!: Table<AuditLog, string>;
  constructor() {
    super("EduCRM");
    this.version(1).stores({
      organizations: "id, name",
      students: "id, studentCode, fullName, status, groupId, courseId, parentId",
      parents: "id, fullName, phone, email",
      teachers: "id, fullName, employmentStatus",
      courses: "id, name, category, active",
      groups: "id, name, courseId, teacherId, status",
      lessons: "id, groupId, teacherId, date, status",
      attendance: "id, lessonId, studentId, status",
      leads: "id, fullName, stage, followUpDate",
      payments: "id, studentId, date, method",
      charges: "id, studentId, date",
      assessments: "id, groupId, type, date",
      results: "id, assessmentId, studentId",
      communications: "id, type, studentId, parentId, groupId, followUpDate",
      auditLogs: "id, entity, entityId, action, createdAt"
    });
  }
}
export const db = new EduCRMDatabase();
