"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listTeachers, createTeacher, updateTeacher } from "@/lib/services/teacherService";
import type { Teacher } from "@/types";
import { Plus, Pencil } from "lucide-react";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Teacher | null>(null);
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", specialization: "", employmentStatus: "active", startDate: new Date().toISOString().slice(0, 10), notes: "" });

  async function load() { setTeachers(await listTeachers()); }
  useEffect(() => { load(); }, []);

  function openAdd() { setEditing(null); setForm({ fullName: "", phone: "", email: "", specialization: "", employmentStatus: "active", startDate: new Date().toISOString().slice(0, 10), notes: "" }); setOpen(true); }
  function openEdit(t: Teacher) { setEditing(t); setForm({ fullName: t.fullName, phone: t.phone || "", email: t.email || "", specialization: t.specialization || "", employmentStatus: t.employmentStatus, startDate: t.startDate, notes: t.notes || "" }); setOpen(true); }
  async function save() {
    if (!form.fullName.trim()) return;
    if (editing) await updateTeacher(editing.id, form as any);
    else await createTeacher({ ...form, courseIds: [], groupIds: [] } as any);
    setOpen(false); await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold">O'qituvchilar</h1><p className="text-sm text-graphite/70">Jami: {teachers.length}</p></div><Button onClick={openAdd}><Plus size={16} /> Yangi o'qituvchi</Button></div>
      <Card className="overflow-x-auto">
        {teachers.length === 0 ? <EmptyState title="O'qituvchilar yo'q" /> : (
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">Ism</th><th className="py-2">Mutaxassislik</th><th className="py-2">Telefon</th><th className="py-2">Holat</th><th className="py-2 text-right">Amal</th></tr></thead>
            <tbody>{teachers.map(t => (
              <tr key={t.id} className="border-t border-lavender/30">
                <td className="py-2">{t.fullName}</td><td className="py-2">{t.specialization || "—"}</td><td className="py-2">{t.phone || "—"}</td>
                <td className="py-2"><span className={`rounded px-2 py-0.5 text-xs ${t.employmentStatus === "active" ? "bg-edu-green/10 text-edu-green" : "bg-lavender/40"}`}>{t.employmentStatus}</span></td>
                <td className="py-2 text-right"><Button size="sm" variant="ghost" onClick={() => openEdit(t)}><Pencil size={14} /></Button></td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Tahrirlash" : "Yangi o'qituvchi"}>
        <div className="space-y-3">
          <div><label className="text-xs font-medium">Ism *</label><Input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Telefon</label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div><div><label className="text-xs font-medium">Email</label><Input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Mutaxassislik</label><Input value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} /></div><div><label className="text-xs font-medium">Holat</label><Select value={form.employmentStatus} onChange={e => setForm({ ...form, employmentStatus: e.target.value })}><option value="active">Faol</option><option value="inactive">Nofaol</option></Select></div></div>
          <div><label className="text-xs font-medium">Boshlangan sana</label><Input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} /></div>
          <div><label className="text-xs font-medium">Izoh</label><Textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
