"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listGroups, createGroup, updateGroup, groupOccupancy } from "@/lib/services/groupService";
import { listCourses } from "@/lib/services/courseService";
import { listTeachers } from "@/lib/services/teacherService";
import type { Group, Course, Teacher } from "@/types";
import { Plus, Pencil } from "lucide-react";

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [occ, setOcc] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Group | null>(null);
  const [form, setForm] = useState({ name: "", courseId: "", teacherId: "", capacity: 15, classroom: "", schedule: "", startDate: new Date().toISOString().slice(0, 10), status: "active" });

  async function load() {
    const [g, c, t] = await Promise.all([listGroups(), listCourses(), listTeachers()]);
    setGroups(g); setCourses(c); setTeachers(t);
    const o: Record<string, number> = {};
    for (const gr of g) o[gr.id] = await groupOccupancy(gr.id);
    setOcc(o);
  }
  useEffect(() => { load(); }, []);

  function openAdd() { setEditing(null); setForm({ name: "", courseId: "", teacherId: "", capacity: 15, classroom: "", schedule: "", startDate: new Date().toISOString().slice(0, 10), status: "active" }); setOpen(true); }
  function openEdit(g: Group) { setEditing(g); setForm({ name: g.name, courseId: g.courseId, teacherId: g.teacherId || "", capacity: g.capacity, classroom: g.classroom || "", schedule: g.schedule || "", startDate: g.startDate, status: g.status }); setOpen(true); }
  async function save() {
    if (!form.name.trim() || !form.courseId) return;
    if (editing) await updateGroup(editing.id, form as any);
    else await createGroup(form as any);
    setOpen(false); await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold">Guruhlar</h1><p className="text-sm text-graphite/70">Jami: {groups.length}</p></div><Button onClick={openAdd}><Plus size={16} /> Yangi guruh</Button></div>
      <Card className="overflow-x-auto">
        {groups.length === 0 ? <EmptyState title="Guruhlar yo'q" /> : (
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">Nomi</th><th className="py-2">Kurs</th><th className="py-2">O'qituvchi</th><th className="py-2">Bandlik</th><th className="py-2">Xona</th><th className="py-2">Holat</th><th className="py-2 text-right">Amal</th></tr></thead>
            <tbody>{groups.map(g => (
              <tr key={g.id} className="border-t border-lavender/30">
                <td className="py-2">{g.name}</td><td className="py-2">{courses.find(c => c.id === g.courseId)?.name || "—"}</td>
                <td className="py-2">{teachers.find(t => t.id === g.teacherId)?.fullName || "—"}</td>
                <td className="py-2">{occ[g.id] || 0}/{g.capacity}</td><td className="py-2">{g.classroom || "—"}</td>
                <td className="py-2"><span className={`rounded px-2 py-0.5 text-xs ${g.status === "active" ? "bg-edu-green/10 text-edu-green" : "bg-lavender/40"}`}>{g.status}</span></td>
                <td className="py-2 text-right"><Button size="sm" variant="ghost" onClick={() => openEdit(g)}><Pencil size={14} /></Button></td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Tahrirlash" : "Yangi guruh"}>
        <div className="space-y-3">
          <div><label className="text-xs font-medium">Nomi *</label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Kurs *</label><Select value={form.courseId} onChange={e => setForm({ ...form, courseId: e.target.value })}><option value="">—</option>{courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</Select></div><div><label className="text-xs font-medium">O'qituvchi</label><Select value={form.teacherId} onChange={e => setForm({ ...form, teacherId: e.target.value })}><option value="">—</option>{teachers.map(t => <option key={t.id} value={t.id}>{t.fullName}</option>)}</Select></div></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Sig'im</label><Input type="number" value={form.capacity} onChange={e => setForm({ ...form, capacity: +e.target.value })} /></div><div><label className="text-xs font-medium">Xona</label><Input value={form.classroom} onChange={e => setForm({ ...form, classroom: e.target.value })} /></div></div>
          <div><label className="text-xs font-medium">Jadval</label><Input value={form.schedule} onChange={e => setForm({ ...form, schedule: e.target.value })} placeholder="Mon/Wed 09:00" /></div>
          <div><label className="text-xs font-medium">Boshlanish sanasi</label><Input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} /></div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
