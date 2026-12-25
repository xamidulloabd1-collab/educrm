"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listAssessments, createAssessment, listResults, recordResult, averageScore } from "@/lib/services/academicService";
import { listGroups } from "@/lib/services/groupService";
import { listStudents } from "@/lib/services/studentService";
import type { AcademicAssessment, AcademicResult, Group, Student } from "@/types";
import { Plus } from "lucide-react";

export default function AcademicsPage() {
  const [assessments, setAssessments] = useState<AcademicAssessment[]>([]);
  const [results, setResults] = useState<AcademicResult[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ groupId: "", title: "", type: "quiz", maxScore: 100, date: new Date().toISOString().slice(0, 10) });

  async function load() { const [a, r, g, s] = await Promise.all([listAssessments(), listResults(), listGroups(), listStudents()]); setAssessments(a); setResults(r); setGroups(g); setStudents(s); }
  useEffect(() => { load(); }, []);

  async function save() {
    if (!form.groupId || !form.title) return;
    await createAssessment(form as any); setOpen(false); await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Akademik natijalar</h1><Button onClick={() => setOpen(true)}><Plus size={16} /> Yangi baholash</Button></div>
      <Card className="overflow-x-auto">
        {assessments.length === 0 ? <EmptyState title="Baholashlar yo'q" /> : (
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">Nomi</th><th className="py-2">Turi</th><th className="py-2">Maks</th><th className="py-2">Sana</th><th className="py-2">O'rtacha</th></tr></thead>
            <tbody>{assessments.map(a => (
              <tr key={a.id} className="border-t border-lavender/30">
                <td className="py-2">{a.title}</td><td className="py-2">{a.type}</td><td className="py-2">{a.maxScore}</td><td className="py-2">{a.date}</td>
                <td className="py-2">{averageScore(results.filter(r => r.assessmentId === a.id), [a])}%</td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title="Yangi baholash">
        <div className="space-y-3">
          <div><label className="text-xs font-medium">Guruh *</label><Select value={form.groupId} onChange={e => setForm({ ...form, groupId: e.target.value })}><option value="">—</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</Select></div>
          <div><label className="text-xs font-medium">Nomi *</label><Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Turi</label><Select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="quiz">Quiz</option><option value="homework">Uy ishi</option><option value="midterm">Midterm</option><option value="final">Final</option><option value="practical">Amaliy</option><option value="project">Loyiha</option></Select></div><div><label className="text-xs font-medium">Maks</label><Input type="number" value={form.maxScore} onChange={e => setForm({ ...form, maxScore: +e.target.value })} /></div></div>
          <div><label className="text-xs font-medium">Sana</label><Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
