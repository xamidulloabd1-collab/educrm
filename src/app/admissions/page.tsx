"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listLeads, createLead, updateLeadStage, convertLeadToStudent } from "@/lib/services/admissionService";
import { listCourses } from "@/lib/services/courseService";
import type { AdmissionLead, LeadStage, Course } from "@/types";
import { Plus, ArrowRight, UserCheck } from "lucide-react";

const STAGES: { key: LeadStage; label: string; color: string }[] = [
  { key: "new_inquiry", label: "Yangi so'rov", color: "bg-lavender/40" },
  { key: "contacted", label: "Bog'lanildi", color: "bg-indigo-soft/20" },
  { key: "trial_scheduled", label: "Trial rejalashtirildi", color: "bg-amber/20" },
  { key: "trial_completed", label: "Trial o'tdi", color: "bg-amber/40" },
  { key: "interested", label: "Qiziqdi", color: "bg-edu-green/20" },
  { key: "enrolled", label: "Yozildi", color: "bg-edu-green/40" },
  { key: "not_interested", label: "Qiziqmadi", color: "bg-edu-red/20" }
];

export default function AdmissionsPage() {
  const [leads, setLeads] = useState<AdmissionLead[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ fullName: "", phone: "", courseId: "", source: "", manager: "", followUpDate: "", notes: "" });
  const [error, setError] = useState("");

  async function load() {
    const [l, c] = await Promise.all([listLeads(), listCourses()]);
    setLeads(l); setCourses(c);
  }
  useEffect(() => { load(); }, []);

  async function save() {
    if (!form.fullName.trim()) { setError("Ism majburiy"); return; }
    try {
      await createLead({ ...form, stage: "new_inquiry" } as any);
      setOpen(false);
      setForm({ fullName: "", phone: "", courseId: "", source: "", manager: "", followUpDate: "", notes: "" });
      setError("");
      await load();
    } catch (e: any) { setError(e.message || "Xatolik"); }
  }

  async function move(lead: AdmissionLead, stage: LeadStage) {
    await updateLeadStage(lead.id, stage);
    await load();
  }

  async function convert(lead: AdmissionLead) {
    try {
      await convertLeadToStudent(lead.id);
      await load();
      alert("O'quvchiga aylantirildi");
    } catch (e: any) { alert(e.message); }
  }

  const byStage = (s: LeadStage) => leads.filter(l => l.stage === s);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">Qabul (Admissions)</h1>
          <p className="text-sm text-graphite/70">Jami lead: {leads.length}</p>
        </div>
        <Button onClick={() => { setOpen(true); setError(""); }}><Plus size={16} /> Yangi lead</Button>
      </div>

      {leads.length === 0 ? (
        <Card><EmptyState title="Lead yo'q" description="Yangi lead qo'shing yoki demo ma'lumotlarni yuklang." /></Card>
      ) : (
        <div className="grid gap-3 overflow-x-auto md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {STAGES.map(stage => (
            <div key={stage.key} className={`rounded-xl border border-lavender/40 p-2 ${stage.color}`}>
              <p className="mb-2 px-1 text-xs font-semibold uppercase text-graphite/80">{stage.label} ({byStage(stage.key).length})</p>
              <div className="space-y-2">
                {byStage(stage.key).map(lead => (
                  <Card key={lead.id} className="p-3">
                    <p className="text-sm font-medium">{lead.fullName}</p>
                    <p className="text-xs text-graphite/60">{lead.phone || "—"}</p>
                    {lead.followUpDate && <p className="mt-1 text-xs text-amber">Follow-up: {lead.followUpDate}</p>}
                    <div className="mt-2 flex flex-wrap gap-1">
                      {stage.key !== "enrolled" && stage.key !== "not_interested" && (
                        <Button size="sm" variant="secondary" onClick={() => {
                          const idx = STAGES.findIndex(s => s.key === stage.key);
                          if (idx < STAGES.length - 2) move(lead, STAGES[idx + 1].key);
                        }}><ArrowRight size={12} /></Button>
                      )}
                      {stage.key === "interested" && (
                        <Button size="sm" onClick={() => convert(lead)}><UserCheck size={12} /> O'quvchi</Button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Yangi lead">
        <div className="space-y-3">
          <div><label className="text-xs font-medium">To'liq ism *</label><Input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium">Telefon</label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
            <div><label className="text-xs font-medium">Kurs</label><Select value={form.courseId} onChange={e => setForm({ ...form, courseId: e.target.value })}><option value="">—</option>{courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</Select></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium">Manba</label><Input value={form.source} onChange={e => setForm({ ...form, source: e.target.value })} placeholder="Instagram, Website..." /></div>
            <div><label className="text-xs font-medium">Menejer</label><Input value={form.manager} onChange={e => setForm({ ...form, manager: e.target.value })} /></div>
          </div>
          <div><label className="text-xs font-medium">Follow-up sanasi</label><Input type="date" value={form.followUpDate} onChange={e => setForm({ ...form, followUpDate: e.target.value })} /></div>
          <div><label className="text-xs font-medium">Izoh</label><Textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
          {error && <p className="text-sm text-edu-red">{error}</p>}
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
