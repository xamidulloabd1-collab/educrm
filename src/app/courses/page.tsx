"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listCourses, createCourse, updateCourse } from "@/lib/services/courseService";
import type { Course } from "@/types";
import { Plus, Pencil } from "lucide-react";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form, setForm] = useState({ name: "", description: "", category: "", durationMonths: 3, level: "", defaultTuition: 0, active: true });

  async function load() { setCourses(await listCourses()); }
  useEffect(() => { load(); }, []);

  function openAdd() { setEditing(null); setForm({ name: "", description: "", category: "", durationMonths: 3, level: "", defaultTuition: 0, active: true }); setOpen(true); }
  function openEdit(c: Course) { setEditing(c); setForm({ name: c.name, description: c.description || "", category: c.category || "", durationMonths: c.durationMonths || 3, level: c.level || "", defaultTuition: c.defaultTuition, active: c.active }); setOpen(true); }
  async function save() {
    if (!form.name.trim()) return;
    if (editing) await updateCourse(editing.id, form as any);
    else await createCourse(form as any);
    setOpen(false); await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold">Kurslar</h1><p className="text-sm text-graphite/70">Jami: {courses.length}</p></div><Button onClick={openAdd}><Plus size={16} /> Yangi kurs</Button></div>
      <Card className="overflow-x-auto">
        {courses.length === 0 ? <EmptyState title="Kurslar yo'q" /> : (
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">Nomi</th><th className="py-2">Kategoriya</th><th className="py-2">Daraja</th><th className="py-2">To'lov</th><th className="py-2">Holat</th><th className="py-2 text-right">Amal</th></tr></thead>
            <tbody>{courses.map(c => (
              <tr key={c.id} className="border-t border-lavender/30">
                <td className="py-2">{c.name}</td><td className="py-2">{c.category || "—"}</td><td className="py-2">{c.level || "—"}</td>
                <td className="py-2">{new Intl.NumberFormat("uz-UZ").format(c.defaultTuition)} UZS</td>
                <td className="py-2"><span className={`rounded px-2 py-0.5 text-xs ${c.active ? "bg-edu-green/10 text-edu-green" : "bg-lavender/40"}`}>{c.active ? "Faol" : "Nofaol"}</span></td>
                <td className="py-2 text-right"><Button size="sm" variant="ghost" onClick={() => openEdit(c)}><Pencil size={14} /></Button></td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Tahrirlash" : "Yangi kurs"}>
        <div className="space-y-3">
          <div><label className="text-xs font-medium">Nomi *</label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="text-xs font-medium">Tavsif</label><Textarea rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Kategoriya</label><Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /></div><div><label className="text-xs font-medium">Daraja</label><Input value={form.level} onChange={e => setForm({ ...form, level: e.target.value })} /></div></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Davomiylik (oy)</label><Input type="number" value={form.durationMonths} onChange={e => setForm({ ...form, durationMonths: +e.target.value })} /></div><div><label className="text-xs font-medium">To'lov (UZS)</label><Input type="number" value={form.defaultTuition} onChange={e => setForm({ ...form, defaultTuition: +e.target.value })} /></div></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} /> Faol</label>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
