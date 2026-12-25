"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { listLessons } from "@/lib/services/timetableService";
import { loadLessonStudents, markAttendance, attendanceRate } from "@/lib/services/attendanceService";
import { db } from "@/lib/db";
import type { Lesson, Student, AttendanceStatus } from "@/types";

export default function AttendancePage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [lessonId, setLessonId] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [marks, setMarks] = useState<Record<string, AttendanceStatus>>({});

  useEffect(() => { listLessons().then(setLessons); }, []);
  useEffect(() => { if (lessonId) { loadLessonStudents(lessonId).then(setStudents); db.attendance.where("lessonId").equals(lessonId).toArray().then(recs => { const m: Record<string, AttendanceStatus> = {}; recs.forEach(r => m[r.studentId] = r.status); setMarks(m); }); } }, [lessonId]);

  async function save() {
    for (const s of students) {
      const st = marks[s.id] || "present";
      await markAttendance(lessonId, s.id, st);
    }
    alert("Saqlandi");
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Davomat</h1>
      <Card>
        <label className="text-xs font-medium">Darsni tanlang</label>
        <Select value={lessonId} onChange={e => setLessonId(e.target.value)}>
          <option value="">—</option>
          {lessons.map(l => <option key={l.id} value={l.id}>{l.date} {l.startTime} — {l.topic || l.groupId}</option>)}
        </Select>
      </Card>
      {lessonId && (
        <Card>
          {students.length === 0 ? <EmptyState title="Bu guruhda o'quvchilar yo'q" /> : (
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">O'quvchi</th><th className="py-2">Holat</th></tr></thead>
              <tbody>{students.map(s => (
                <tr key={s.id} className="border-t border-lavender/30">
                  <td className="py-2">{s.fullName}</td>
                  <td className="py-2"><Select value={marks[s.id] || "present"} onChange={e => setMarks({ ...marks, [s.id]: e.target.value as AttendanceStatus })} className="w-40"><option value="present">Keldi</option><option value="late">Kechikdi</option><option value="absent">Kelmadi</option><option value="excused">Uzrli</option></Select></td>
                </tr>
              ))}</tbody>
            </table>
          )}
          <div className="mt-3"><Button onClick={save}>Saqlash</Button></div>
        </Card>
      )}
    </div>
  );
}
