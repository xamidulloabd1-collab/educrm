"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { overviewMetrics, enrollmentTrend, attendanceTrend, paymentTrend } from "@/lib/services/analyticsService";
import { listStudents } from "@/lib/services/studentService";
import { listPayments } from "@/lib/services/financeService";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Download } from "lucide-react";

function toCsv(rows: any[], name: string) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const csv = [keys.join(","), ...rows.map(r => keys.map(k => JSON.stringify(r[k] ?? "")).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const [m, setM] = useState<any>(null);
  const [enr, setEnr] = useState<any[]>([]);
  const [att, setAtt] = useState<any[]>([]);
  const [pay, setPay] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([overviewMetrics(), enrollmentTrend(30), attendanceTrend(30), paymentTrend(6), listStudents(), listPayments()])
      .then(([mm, e, a, p, s, pp]) => { setM(mm); setEnr(e); setAtt(a); setPay(p); setStudents(s); setPayments(pp); });
  }, []);

  if (!m) return <div>Yuklanmoqda...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Hisobotlar</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card><CardTitle>O'quvchilar</CardTitle><p className="mt-2 text-3xl font-bold">{m.activeStudents}</p><Button size="sm" className="mt-3" onClick={() => toCsv(students, "students.csv")}><Download size={14} /> CSV</Button></Card>
        <Card><CardTitle>To'lovlar</CardTitle><p className="mt-2 text-3xl font-bold">{payments.length}</p><Button size="sm" className="mt-3" onClick={() => toCsv(payments, "payments.csv")}><Download size={14} /> CSV</Button></Card>
      </div>
      <Card><CardTitle>O'sish trendi</CardTitle><div className="mt-3 h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={enr}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis /><Tooltip /><Line dataKey="count" stroke="#3B3B98" /></LineChart></ResponsiveContainer></div></Card>
      <Card><CardTitle>Davomat trendi</CardTitle><div className="mt-3 h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={att}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis /><Tooltip /><Line dataKey="rate" stroke="#1FBF75" /></LineChart></ResponsiveContainer></div></Card>
      <Card><CardTitle>To'lovlar trendi</CardTitle><div className="mt-3 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={pay}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="amount" fill="#3B3B98" /></BarChart></ResponsiveContainer></div></Card>
    </div>
  );
}
