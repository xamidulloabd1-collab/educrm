"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { listPayments, addPayment, addCharge, studentBalance, listCharges } from "@/lib/services/financeService";
import { listStudents } from "@/lib/services/studentService";
import type { PaymentTransaction, Student, StudentCharge } from "@/types";
import { Plus } from "lucide-react";

export default function PaymentsPage() {
  const [payments, setPayments] = useState<PaymentTransaction[]>([]);
  const [charges, setCharges] = useState<StudentCharge[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ studentId: "", amount: 0, date: new Date().toISOString().slice(0, 10), method: "cash", notes: "" });

  async function load() { const [p, c, s] = await Promise.all([listPayments(), listCharges(), listStudents()]); setPayments(p); setCharges(c); setStudents(s); }
  useEffect(() => { load(); }, []);

  async function save() {
    if (!form.studentId || !form.amount) return;
    await addPayment({ ...form, currency: "UZS", method: form.method as any } as any);
    setOpen(false); await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">To'lovlar</h1><Button onClick={() => setOpen(true)}><Plus size={16} /> Yangi to'lov</Button></div>
      <Card className="overflow-x-auto">
        {payments.length === 0 ? <EmptyState title="To'lovlar yo'q" /> : (
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="text-left text-xs uppercase text-graphite/60"><th className="py-2">O'quvchi</th><th className="py-2">Summa</th><th className="py-2">Sana</th><th className="py-2">Usul</th></tr></thead>
            <tbody>{payments.map(p => (
              <tr key={p.id} className="border-t border-lavender/30">
                <td className="py-2">{students.find(s => s.id === p.studentId)?.fullName || "—"}</td>
                <td className="py-2">{new Intl.NumberFormat("uz-UZ").format(p.amount)} {p.currency}</td>
                <td className="py-2">{p.date}</td><td className="py-2">{p.method}</td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>
      <Modal open={open} onClose={() => setOpen(false)} title="Yangi to'lov">
        <div className="space-y-3">
          <div><label className="text-xs font-medium">O'quvchi *</label><Select value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })}><option value="">—</option>{students.map(s => <option key={s.id} value={s.id}>{s.fullName}</option>)}</Select></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-medium">Summa</label><Input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: +e.target.value })} /></div><div><label className="text-xs font-medium">Sana</label><Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></div></div>
          <div><label className="text-xs font-medium">Usul</label><Select value={form.method} onChange={e => setForm({ ...form, method: e.target.value })}><option value="cash">Naqd</option><option value="bank_transfer">Bank</option><option value="card">Karta</option><option value="other">Boshqa</option></Select></div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setOpen(false)}>Bekor</Button><Button onClick={save}>Saqlash</Button></div>
        </div>
      </Modal>
    </div>
  );
}
