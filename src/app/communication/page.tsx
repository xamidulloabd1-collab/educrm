"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listCommunications, createCommunication } from "@/lib/services/communicationService";
import { listStudents } from "@/lib/services/studentService";
import type { CommunicationRecord, Student } from "@/types";
import { Plus } from "lucide-react";

export default function CommunicationPage() {
  const [records, setRecords] = useState<CommunicationRecord[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: "phone_call", studentId: "", subject: "", body: "", followUpDate: "" });

  async function load() { const [c, s] = await Promise.all([listCommunications(), listStudents()]); setRecords(c); setStudents(s); }
  useEffect(() => { load(); }, []);

  async function save() {
    if (!form.subject) return;
    await createCommunication(form as any); setOpen(false); await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Aloqa</h1><Button onClick={() => setOpen(true)}><Plus size={16} /> Yangi yozuv</Button></div>
      <Card className="overflow-x-auto">
        {records.length === 0 ? <EmptyState title="Yozuvlar yo'q" /> : (
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">Turi</th><th className="py-2">Mavzu</th><th className="py-2">O'quvchi</th><th className="py-2">Follow-up</th></tr></thead>
            <tbody>{records.map(r => (
              <tr key={r.id} className="border-t border-lavender/30">
                <td className="py-2">{r.type}</td><td className="py-2">{r.subject || "—"}</td>
                <td className="py-2">{students.find(s => s.id === r.studentId)?.fullName || "—"}</td>
                <td className="py-2">{r.followUpDate || "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title="Yangi aloqa yozuvi">
        <div className="space-y-3">
          <div><label className="text-xs font-medium">Turi</label><Select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="phone_call">Telefon</option><option value="in_person">Uchrashuv</option><option value="message">Xabar</option><option value="announcement">E'lon</option><option value="note">Eslatma</option></Select></div>
          <div><label className="text-xs font-medium">O'quvchi</label><Select value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })}><option value="">—</option>{students.map(s => <option key={s.id} value={s.id}>{s.fullName}</option>)}</Select></div>
          <div><label className="text-xs font-medium">Mavzu *</label><Input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} /></div>
          <div><label className="text-xs font-medium">Matn</label><Textarea rows={3} value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} /></div>
          <div><label className="text-xs font-medium">Follow-up</label><Input type="date" value={form.followUpDate} onChange={e => setForm({ ...form, followUpDate: e.target.value })} /></div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
