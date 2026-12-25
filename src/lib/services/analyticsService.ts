import { db } from "@/lib/db";
export async function overviewMetrics() {
  const [students, groups, teachers, lessons, attendance, payments, charges, leads] = await Promise.all([
    db.students.toArray(), db.groups.toArray(), db.teachers.toArray(), db.lessons.toArray(),
    db.attendance.toArray(), db.payments.toArray(), db.charges.toArray(), db.leads.toArray()
  ]);
  const activeStudents = students.filter(s => s.status === "active").length;
  const activeGroups = groups.filter(g => g.status === "active").length;
  const activeTeachers = teachers.filter(t => t.employmentStatus === "active").length;
  const today = new Date().toISOString().slice(0, 10);
  const todaysLessons = lessons.filter(l => l.date === today).length;
  const attendanceRate = attendance.length ? Math.round((attendance.filter(a => a.status === "present" || a.status === "late").length / attendance.length) * 100) : 0;
  const newAdmissions = leads.filter(l => l.stage === "enrolled").length;
  const totalCharges = charges.reduce((s, c) => s + c.amount - (c.discount || 0) + (c.adjustment || 0), 0);
  const totalPayments = payments.reduce((s, p) => s + p.amount, 0);
  const outstanding = totalCharges - totalPayments;
  const month = new Date().toISOString().slice(0, 7);
  const monthlyRevenue = payments.filter(p => p.date.startsWith(month)).reduce((s, p) => s + p.amount, 0);
  return { activeStudents, activeGroups, activeTeachers, todaysLessons, attendanceRate, newAdmissions, outstanding, monthlyRevenue, totalCharges, totalPayments };
}
export async function enrollmentTrend(days = 30) {
  const students = await db.students.toArray(); const map = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) { const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10); map.set(d, 0); }
  for (const s of students) if (map.has(s.enrollmentDate)) map.set(s.enrollmentDate, (map.get(s.enrollmentDate) || 0) + 1);
  return Array.from(map.entries()).map(([date, count]) => ({ date, count }));
}
export async function attendanceTrend(days = 30) {
  const records = await db.attendance.toArray(); const lessons = await db.lessons.toArray();
  const lessonMap = new Map(lessons.map(l => [l.id, l])); const map = new Map<string, { total: number; present: number }>();
  for (let i = days - 1; i >= 0; i--) { const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10); map.set(d, { total: 0, present: 0 }); }
  for (const r of records) { const l = lessonMap.get(r.lessonId); if (!l || !map.has(l.date)) continue; const cur = map.get(l.date)!; cur.total++; if (r.status === "present" || r.status === "late") cur.present++; }
  return Array.from(map.entries()).map(([date, v]) => ({ date, rate: v.total ? Math.round((v.present / v.total) * 100) : 0 }));
}
export async function paymentTrend(months = 6) {
  const payments = await db.payments.toArray(); const map = new Map<string, number>(); const now = new Date();
  for (let i = months - 1; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); map.set(d.toISOString().slice(0, 7), 0); }
  for (const p of payments) { const k = p.date.slice(0, 7); if (map.has(k)) map.set(k, (map.get(k) || 0) + p.amount); }
  return Array.from(map.entries()).map(([month, amount]) => ({ month, amount }));
}
export async function studentsByCourse() {
  const [students, courses] = await Promise.all([db.students.toArray(), db.courses.toArray()]);
  return courses.map(c => ({ name: c.name, count: students.filter(s => s.courseId === c.id).length }));
}
export async function groupOccupancy() {
  const [groups, students] = await Promise.all([db.groups.toArray(), db.students.toArray()]);
  return groups.map(g => ({ name: g.name, occupied: students.filter(s => s.groupId === g.id).length, capacity: g.capacity }));
}
