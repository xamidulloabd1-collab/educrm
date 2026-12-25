"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listStudents, createStudent, updateStudent, archiveStudent, deleteStudent } from "@/lib/services/studentService";
import { listCourses } from "@/lib/services/courseService";
import { listGroups } from "@/lib/services/groupService";
import type { Student, Course, Group } from "@/types";
import { Plus, Pencil, Archive, Trash2, Search } from "lucide-react";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", courseId: "", groupId: "", enrollmentDate: new Date().toISOString().slice(0, 10), status: "active", notes: "" });
  const [error, setError] = useState("");

  async function load() {
    const [s, c, g] = await Promise.all([listStudents(), listCourses(), listGroups()]);
    setStudents(s); setCourses(c); setGroups(g);
  }
  useEffect(() => { load(); }, []);

  function openAdd() {
    setEditing(null);
    setForm({ fullName: "", phone: "", email: "", courseId: "", groupId: "", enrollmentDate: new Date().toISOString().slice(0, 10), status: "active", notes: "" });
    setError(""); setOpen(true);
  }
  function openEdit(s: Student) {
    setEditing(s);
    setForm({ fullName: s.fullName, phone: s.phone || "", email: s.email || "", courseId: s.courseId || "", groupId: s.groupId || "", enrollmentDate: s.enrollmentDate, status: s.status, notes: s.notes || "" });
    setError(""); setOpen(true);
  }
  async function save() {
    setError("");
    if (!form.fullName.trim()) { setError("Ism majburiy"); return; }
    try {
      if (editing) await updateStudent(editing.id, form as any);
      else await createStudent(form as any);
      setOpen(false); await load();
    } catch (e: any) { setError(e.message || "Xatolik"); }
  }

  const filtered = students.filter(s => {
    const qm = !q || s.fullName.toLowerCase().includes(q.toLowerCase()) || s.studentCode.toLowerCase().includes(q.toLowerCase()) || (s.phone || "").includes(q);
    const sm = !statusFilter || s.status === statusFilter;
    return qm && sm;
  });

  const courseName = (id?: string) => courses.find(c => c.id === id)?.name || "—";
  const groupName = (id?: string) => groups.find(g => g.id === id)?.name || "—";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">O'quvchilar</h1>
          <p className="text-sm text-graphite/70">Jami: {students.length}</p>
        </div>
        <Button onClick={openAdd}><Plus size={16} /> Yangi o'quvchi</Button>
      </div>

      <Card>
        <div className="flex flex-wrap gap-2">
          <div className="relative max-w-xs flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-graphite/50" />
            <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Ism, kod yoki telefon..." className="pl-9" />
          </div>
          <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-40">
            <option value="">Barcha holatlar</option>
            <option value="active">Faol</option>
            <option value="on_hold">Kutilmoqda</option>
            <option value="graduated">Bitirgan</option>
            <option value="left">Ketgan</option>
            <option value="archived">Arxiv</option>
          </Select>
        </div>
      </Card>

      <Card className="overflow-x-auto">
        {filtered.length === 0 ? <EmptyState title="O'quvchilar topilmadi" description="Yangi o'quvchi qo'shing yoki filtrlarni o'zgartiring." /> : (
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-graphite/60">
                <th className="py-2">Kod</th><th className="py-2">Ism</th><th className="py-2">Telefon</th>
                <th className="py-2">Kurs</th><th className="py-2">Guruh</th><th className="py-2">Holat</th><th className="py-2 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="border-t border-lavender/30">
                  <td className="py-2 font-mono text-xs">{s.studentCode}</td>
                  <td className="py-2">{s.fullName}</td>
                  <td className="py-2">{s.phone || "—"}</td>
                  <td className="py-2">{courseName(s.courseId)}</td>
                  <td className="py-2">{groupName(s.groupId)}</td>
                  <td className="py-2"><span className={`rounded px-2 py-0.5 text-xs ${s.status === "active" ? "bg-edu-green/10 text-edu-green" : "bg-lavender/40 text-graphite"}`}>{s.status}</span></td>
                  <td className="py-2 text-right">
                    <div className="inline-flex gap-1">
                      <Button size="sm" variant="ghost" onClick={() => openEdit(s)}><Pencil size={14} /></Button>
                      <Button size="sm" variant="ghost" onClick={async () => { await archiveStudent(s.id); load(); }}><Archive size={14} /></Button>
                      <Button size="sm" variant="ghost" onClick={async () => { if (confirm("O'chirilsinmi?")) { await deleteStudent(s.id); load(); } }}><Trash2 size={14} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "O'quvchini tahrirlash" : "Yangi o'quvchi"}>
        <div className="space-y-3">
          <div><label className="text-xs font-medium">To'liq ism *</label><Input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium">Telefon</label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
            <div><label className="text-xs font-medium">Email</label><Input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium">Kurs</label><Select value={form.courseId} onChange={e => setForm({ ...form, courseId: e.target.value })}><option value="">—</option>{courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</Select></div>
            <div><label className="text-xs font-medium">Guruh</label><Select value={form.groupId} onChange={e => setForm({ ...form, groupId: e.target.value })}><option value="">—</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</Select></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium">Qabul sanasi</label><Input type="date" value={form.enrollmentDate} onChange={e => setForm({ ...form, enrollmentDate: e.target.value })} /></div>
            <div><label className="text-xs font-medium">Holat</label><Select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option value="active">Faol</option><option value="on_hold">Kutilmoqda</option><option value="graduated">Bitirgan</option><option value="left">Ketgan</option><option value="archived">Arxiv</option></Select></div>
          </div>
          <div><label className="text-xs font-medium">Izoh</label><Textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
          {error && <p className="text-sm text-edu-red">{error}</p>}
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor qilish</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
