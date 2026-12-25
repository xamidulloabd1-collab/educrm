"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listParents, createParent, updateParent } from "@/lib/services/parentService";
import { listStudents } from "@/lib/services/studentService";
import type { Parent, Student } from "@/types";
import { Plus, Pencil } from "lucide-react";

export default function ParentsPage() {
  const [parents, setParents] = useState<Parent[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Parent | null>(null);
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", relationship: "", preferredLanguage: "uz", notes: "", studentIds: [] as string[] });

  async function load() { const [p, s] = await Promise.all([listParents(), listStudents()]); setParents(p); setStudents(s); }
  useEffect(() => { load(); }, []);

  function openAdd() { setEditing(null); setForm({ fullName: "", phone: "", email: "", relationship: "", preferredLanguage: "uz", notes: "", studentIds: [] }); setOpen(true); }
  function openEdit(p: Parent) { setEditing(p); setForm({ fullName: p.fullName, phone: p.phone || "", email: p.email || "", relationship: p.relationship || "", preferredLanguage: p.preferredLanguage || "uz", notes: p.notes || "", studentIds: p.studentIds }); setOpen(true); }
  async function save() {
    if (!form.fullName.trim()) return;
    if (editing) await updateParent(editing.id, form as any);
    else await createParent(form as any);
    setOpen(false); await load();
  }
  function toggleStudent(id: string) {
    setForm(f => ({ ...f, studentIds: f.studentIds.includes(id) ? f.studentIds.filter(x => x !== id) : [...f.studentIds, id] }));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><div><h1 className="text-2xl font-bold">Ota-onalar</h1><p className="text-sm text-graphite/70">Jami: {parents.length}</p></div><Button onClick={openAdd}><Plus size={16} /> Yangi ota-ona</Button></div>
      <Card className="overflow-x-auto">
        {parents.length === 0 ? <EmptyState title="Ota-onalar yo'q" description="Yangi ota-ona qo'shing." /> : (
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">Ism</th><th className="py-2">Telefon</th><th className="py-2">Email</th><th className="py-2">Bog'lanish</th><th className="py-2">O'quvchilar</th><th className="py-2 text-right">Amal</th></tr></thead>
            <tbody>{parents.map(p => (
              <tr key={p.id} className="border-t border-lavender/30">
                <td className="py-2">{p.fullName}</td><td className="py-2">{p.phone || "—"}</td><td className="py-2">{p.email || "—"}</td><td className="py-2">{p.relationship || "—"}</td>
                <td className="py-2">{p.studentIds.map(id => students.find(s => s.id === id)?.fullName).filter(Boolean).join(", ") || "—"}</td>
                <td className="py-2 text-right"><Button size="sm" variant="ghost" onClick={() => openEdit(p)}><Pencil size={14} /></Button></td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Tahrirlash" : "Yangi ota-ona"}>
        <div className="space-y-3">
          <div><label className="text-xs font-medium">Ism *</label><Input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Telefon</label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div><div><label className="text-xs font-medium">Email</label><Input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Bog'lanish</label><Input value={form.relationship} onChange={e => setForm({ ...form, relationship: e.target.value })} placeholder="Ota, Ona..." /></div><div><label className="text-xs font-medium">Til</label><Input value={form.preferredLanguage} onChange={e => setForm({ ...form, preferredLanguage: e.target.value })} /></div></div>
          <div><label className="text-xs font-medium">O'quvchilar</label><div className="max-h-32 overflow-y-auto rounded border border-lavender/40 p-2">{students.map(s => <label key={s.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.studentIds.includes(s.id)} onChange={() => toggleStudent(s.id)} />{s.fullName}</label>)}</div></div>
          <div><label className="text-xs font-medium">Izoh</label><Textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
