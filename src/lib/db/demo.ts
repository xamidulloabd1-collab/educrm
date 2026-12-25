import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { AdmissionLead, LeadStage } from "@/types";

export async function generateDemoData() {
  const count = await db.students.count();
  if (count > 0) return { created: false };

  const now = Date.now();
  const today = new Date();
  const d = (o: number) => new Date(today.getTime() + o * 86400000).toISOString().slice(0, 10);

  const courses = [
    { name: "English", category: "Language", defaultTuition: 600000, description: "General English" },
    { name: "Mathematics", category: "STEM", defaultTuition: 500000, description: "School math" },
    { name: "Programming", category: "IT", defaultTuition: 900000, description: "Web development" },
    { name: "IELTS Prep", category: "Language", defaultTuition: 800000, description: "IELTS preparation" }
  ].map(c => ({ ...c, id: uid("crs"), active: true, createdAt: now, updatedAt: now }));
  await db.courses.bulkAdd(courses);

  const teachers = [
    { fullName: "Aziz Karimov (Demo)", specialization: "English", courseIds: [courses[0].id], groupIds: [] },
    { fullName: "Dilnoza Yusupova (Demo)", specialization: "Mathematics", courseIds: [courses[1].id], groupIds: [] },
    { fullName: "Rustam Aliyev (Demo)", specialization: "Programming", courseIds: [courses[2].id], groupIds: [] }
  ].map(t => ({
    ...t, id: uid("tea"), employmentStatus: "active" as const,
    startDate: "2024-01-10", isDemo: true, createdAt: now, updatedAt: now
  }));
  await db.teachers.bulkAdd(teachers);

  const groups = [
    { name: "ENG-A1 Morning", courseId: courses[0].id, teacherId: teachers[0].id, capacity: 15, classroom: "Room 101", schedule: "Mon/Wed/Fri 09:00", startDate: "2025-09-01" },
    { name: "MATH-B2 Evening", courseId: courses[1].id, teacherId: teachers[1].id, capacity: 12, classroom: "Room 202", schedule: "Tue/Thu 18:00", startDate: "2025-09-01" },
    { name: "WEB-101", courseId: courses[2].id, teacherId: teachers[2].id, capacity: 10, classroom: "Lab 1", schedule: "Mon/Wed 14:00", startDate: "2025-10-01" }
  ].map(g => ({
    ...g, id: uid("grp"), status: "active" as const,
    isDemo: true, createdAt: now, updatedAt: now
  }));
  await db.groups.bulkAdd(groups);

  const names = [
    "Ali Valiyev", "Oysha Karimova", "Bobur Toshmatov", "Malika Rahimova",
    "Sardor Qodirov", "Zarina Ismoilova", "Jasur Abdullayev", "Nargiza Sultonova",
    "Otabek Yusupov", "Gulnora Mirzayeva", "Shohruh Nazarov", "Dilnoza Ergasheva",
    "Islom Tursunov", "Kamola Olimova", "Behruz Hamidov"
  ];
  const students = names.map((n, i) => ({
    id: uid("stu"),
    studentCode: `STU-${String(i + 1).padStart(4, "0")}`,
    fullName: `${n} (Demo)`,
    phone: `+998 90 ${String(100 + i).padStart(3, "0")} ${String(10 + i).padStart(2, "0")} ${String(10 + i).padStart(2, "0")}`,
    courseId: courses[i % courses.length].id,
    groupId: groups[i % groups.length].id,
    enrollmentDate: d(-30 + i * 2),
    status: "active" as const,
    isDemo: true, createdAt: now, updatedAt: now
  }));
  await db.students.bulkAdd(students);

  // FIX 1: stage ni LeadStage sifatida belgilaymiz
  const leadSeeds: Array<{
    fullName: string; phone: string; courseId: string;
    stage: LeadStage; source: string; manager: string; followUpDate: string;
  }> = [
    { fullName: "Kamila Yuldasheva (Demo)", phone: "+998 90 123 45 67", courseId: courses[0].id, stage: "new_inquiry", source: "Instagram", manager: "Admin", followUpDate: d(1) },
    { fullName: "Farrux Nazarov (Demo)", phone: "+998 91 987 65 43", courseId: courses[2].id, stage: "contacted", source: "Website", manager: "Admin", followUpDate: d(2) },
    { fullName: "Shahnoza Ismoilova (Demo)", phone: "+998 93 555 11 22", courseId: courses[3].id, stage: "trial_scheduled", source: "Telegram", manager: "Manager", followUpDate: d(3) },
    { fullName: "Rustam Mirzayev (Demo)", phone: "+998 94 777 88 99", courseId: courses[1].id, stage: "interested", source: "Referral", manager: "Admin", followUpDate: d(5) }
  ];
  const leads: AdmissionLead[] = leadSeeds.map(l => ({
    ...l, id: uid("lead"), notes: "Demo lead", isDemo: true,
    createdAt: now, updatedAt: now
  }));
  await db.leads.bulkAdd(leads);

  const lessons = [];
  for (let i = 0; i < 14; i++) {
    const date = d(i);
    for (const g of groups) {
      if (i % 2 === 0 || g.name.startsWith("WEB")) {
        lessons.push({
          id: uid("les"), groupId: g.id, teacherId: g.teacherId, courseId: g.courseId,
          classroom: g.classroom, date, startTime: "09:00", endTime: "10:00",
          topic: `Lesson ${i + 1}`, status: "scheduled" as const,
          isDemo: true, createdAt: now, updatedAt: now
        });
      }
    }
  }
  await db.lessons.bulkAdd(lessons);

  const att = [];
  for (const l of lessons.slice(0, 6)) {
    const groupStudents = students.filter(s => s.groupId === l.groupId);
    for (const s of groupStudents) {
      const rnd = Math.random();
      const status = rnd < 0.75 ? "present" : rnd < 0.85 ? "late" : rnd < 0.95 ? "absent" : "excused";
      att.push({ id: uid("att"), lessonId: l.id, studentId: s.id, status, recordedAt: now, updatedAt: now });
    }
  }
  await db.attendance.bulkAdd(att as any);

  const charges = students.map(s => ({
    id: uid("chg"), studentId: s.id, amount: 600000, currency: "UZS",
    date: d(-15), description: "Monthly tuition", createdAt: now
  }));
  await db.charges.bulkAdd(charges);

  const payments = students.slice(0, 12).map((s, i) => ({
    id: uid("pay"), studentId: s.id,
    amount: i % 3 === 0 ? 300000 : 600000, currency: "UZS",
    date: d(-10 + (i % 5)),
    method: (i % 2 === 0 ? "cash" : "card") as any,
    notes: "Demo payment", createdAt: now
  }));
  await db.payments.bulkAdd(payments);

  const assessments = groups.map(g => ({
    id: uid("asm"), groupId: g.id, courseId: g.courseId, title: "Quiz #1",
    type: "quiz" as const, maxScore: 100, date: d(-5), createdAt: now
  }));
  await db.assessments.bulkAdd(assessments);

  const results = [];
  for (const a of assessments) {
    const gs = students.filter(s => s.groupId === a.groupId);
    for (const s of gs) {
      results.push({
        id: uid("res"), assessmentId: a.id, studentId: s.id,
        score: 60 + Math.floor(Math.random() * 40), createdAt: now
      });
    }
  }
  await db.results.bulkAdd(results);

  return { created: true };
}

// FIX 2: Dexie transaction cheklovi (max 7 tables) — oddiy clear() bilan almashtiramiz
export async function resetDemoData() {
  await db.students.clear();
  await db.parents.clear();
  await db.teachers.clear();
  await db.courses.clear();
  await db.groups.clear();
  await db.lessons.clear();
  await db.attendance.clear();
  await db.leads.clear();
  await db.payments.clear();
  await db.charges.clear();
  await db.assessments.clear();
  await db.results.clear();
  await db.communications.clear();
  await db.auditLogs.clear();
  return generateDemoData();
}
