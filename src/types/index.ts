export type ID = string;
export type Timestamp = number;
export type StudentStatus = "active" | "on_hold" | "graduated" | "left" | "archived";
export type LeadStage = "new_inquiry" | "contacted" | "trial_scheduled" | "trial_completed" | "interested" | "enrolled" | "not_interested";
export type AttendanceStatus = "present" | "absent" | "late" | "excused";
export type PaymentMethod = "cash" | "bank_transfer" | "card" | "other";
export type AssessmentType = "quiz" | "homework" | "midterm" | "final" | "practical" | "project";
export type CommunicationType = "phone_call" | "in_person" | "message" | "announcement" | "note";
export type UserRole = "owner" | "admin" | "manager" | "teacher" | "accountant";
export type LessonStatus = "scheduled" | "completed" | "cancelled" | "rescheduled";

export interface Organization { id: ID; name: string; logo?: string; address?: string; phone?: string; email?: string; academicYear: string; currency: string; timezone: string; language: "uz" | "ru" | "en"; workingDays: number[]; defaultLessonDuration: number; createdAt: Timestamp; updatedAt: Timestamp; }
export interface Student { id: ID; studentCode: string; fullName: string; avatar?: string; birthDate?: string; phone?: string; email?: string; parentId?: ID; courseId?: ID; groupId?: ID; enrollmentDate: string; status: StudentStatus; notes?: string; isDemo?: boolean; createdAt: Timestamp; updatedAt: Timestamp; }
export interface Parent { id: ID; fullName: string; phone?: string; email?: string; relationship?: string; studentIds: ID[]; preferredLanguage?: string; notes?: string; isDemo?: boolean; createdAt: Timestamp; updatedAt: Timestamp; }
export interface Teacher { id: ID; fullName: string; avatar?: string; phone?: string; email?: string; specialization?: string; courseIds: ID[]; groupIds: ID[]; employmentStatus: "active" | "inactive"; startDate: string; notes?: string; isDemo?: boolean; createdAt: Timestamp; updatedAt: Timestamp; }
export interface Course { id: ID; name: string; description?: string; category?: string; durationMonths?: number; level?: string; defaultTuition: number; active: boolean; createdAt: Timestamp; updatedAt: Timestamp; }
export interface Group { id: ID; name: string; courseId: ID; teacherId?: ID; capacity: number; classroom?: string; schedule?: string; startDate: string; endDate?: string; status: "active" | "archived"; isDemo?: boolean; createdAt: Timestamp; updatedAt: Timestamp; }
export interface Lesson { id: ID; groupId: ID; teacherId?: ID; courseId?: ID; classroom?: string; date: string; startTime: string; endTime: string; topic?: string; status: LessonStatus; isDemo?: boolean; createdAt: Timestamp; updatedAt: Timestamp; }
export interface AttendanceRecord { id: ID; lessonId: ID; studentId: ID; status: AttendanceStatus; note?: string; recordedAt: Timestamp; updatedAt: Timestamp; }
export interface AdmissionLead { id: ID; fullName: string; phone?: string; courseId?: ID; preferredSchedule?: string; source?: string; manager?: string; followUpDate?: string; notes?: string; stage: LeadStage; convertedStudentId?: ID; isDemo?: boolean; createdAt: Timestamp; updatedAt: Timestamp; }
export interface PaymentTransaction { id: ID; studentId: ID; amount: number; currency: string; date: string; method: PaymentMethod; reference?: string; notes?: string; recordedBy?: string; isCorrection?: boolean; createdAt: Timestamp; }
export interface StudentCharge { id: ID; studentId: ID; amount: number; currency: string; date: string; description: string; discount?: number; adjustment?: number; createdAt: Timestamp; }
export interface AcademicAssessment { id: ID; groupId: ID; courseId?: ID; title: string; type: AssessmentType; maxScore: number; date: string; feedback?: string; createdAt: Timestamp; }
export interface AcademicResult { id: ID; assessmentId: ID; studentId: ID; score: number; feedback?: string; createdAt: Timestamp; }
export interface CommunicationRecord { id: ID; type: CommunicationType; studentId?: ID; parentId?: ID; groupId?: ID; subject?: string; body?: string; followUpDate?: string; createdAt: Timestamp; }
export interface AuditLog { id: ID; entity: string; entityId: ID; action: string; details?: string; createdAt: Timestamp; }
export interface AppSettings { theme: "light" | "dark"; language: "uz" | "ru" | "en"; currentOrganizationId?: ID; currentRole: UserRole; onboardingDone: boolean; }
