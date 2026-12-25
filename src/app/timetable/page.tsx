"use client";
import { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { listLessons, createLesson, updateLesson } from "@/lib/services/timetableService";
import { listGroups } from "@/lib/services/groupService";
import { listTeachers } from "@/lib/services/teacherService";
import type { Lesson, Group, Teacher } from "@/types";
import { Plus } from "lucide-react";

export default function TimetablePage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ groupId: "", teacherId: "", classroom: "", date: new Date().toISOString().slice(0, 10), startTime: "09:00", endTime: "10:00", topic: "", status: "scheduled" });
  const [warnings, setWarnings] = useState<string[]>([]);
  const [error, setError] = useState("");

  async function load() { const [l, g, t] = await Promise.all([listLessons(), listGroups(), listTeachers()]); setLessons(l); setGroups(g); setTeachers(t); }
  useEffect(() => { load(); }, []);

  async function save() {
    setError(""); setWarnings([]);
    if (!form.groupId) { setError("Guruh tanlang"); return; }
    try {
      const res = await createLesson(form as any);
      if (res.warnings.length) { setWarnings(res.warnings); }
      else { setOpen(false); await load(); }
    } catch (e: any) { setError(e.message || "Xatolik"); }
  }

  const events = lessons.map(l => ({
    id: l.id, title: `${groups.find(g => g.id === l.groupId)?.name || "Dars"}${l.topic ? " — " + l.topic : ""}`,
    start: `${l.date}T${l.startTime}`, end: `${l.date}T${l.endTime}`,
    backgroundColor: l.status === "cancelled" ? "#E5484D" : "#3B3B98"
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Jadval</h1><Button onClick={() => { setOpen(true); setWarnings([]); setError(""); }}><Plus size={16} /> Yangi dars</Button></div>
      <Card>
        <FullCalendar plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]} initialView="timeGridWeek" headerToolbar={{ left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,timeGridDay" }} events={events} height="auto" locale="uz" />
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title="Yangi dars">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium">Guruh *</label><Select value={form.groupId} onChange={e => setForm({ ...form, groupId: e.target.value })}><option value="">—</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</Select></div>
            <div><label className="text-xs font-medium">O'qituvchi</label><Select value={form.teacherId} onChange={e => setForm({ ...form, teacherId: e.target.value })}><option value="">—</option>{teachers.map(t => <option key={t.id} value={t.id}>{t.fullName}</option>)}</Select></div>
          </div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Sana</label><Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></div><div><label className="text-xs font-medium">Xona</label><Input value={form.classroom} onChange={e => setForm({ ...form, classroom: e.target.value })} /></div></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Boshlanish</label><Input type="time" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} /></div><div><label className="text-xs font-medium">Tugash</label><Input type="time" value={form.endTime} onChange={e => setForm({ ...form, endTime: e.target.value })} /></div></div>
          <div><label className="text-xs font-medium">Mavzu</label><Input value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} /></div>
          {warnings.length > 0 && <div className="rounded bg-amber/10 p-2 text-xs text-amber">{warnings.map((w, i) => <p key={i}>⚠️ {w}</p>)}</div>}
          {error && <p className="text-sm text-edu-red">{error}</p>}
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>{warnings.length ? "Baribir saqlash" : "Saqlash"}</Button></div>
        </div>
      </Modal>
    </div>
  );
}
