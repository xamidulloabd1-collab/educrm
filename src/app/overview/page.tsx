"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  overviewMetrics, enrollmentTrend, attendanceTrend,
  paymentTrend, studentsByCourse, groupOccupancy
} from "@/lib/services/analyticsService";
import { generateDemoData } from "@/lib/db/demo";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend
} from "recharts";
import { Users, UserPlus, Group, GraduationCap, Calendar, CheckCircle2, Wallet, TrendingUp, Database } from "lucide-react";

export default function OverviewPage() {
  const [m, setM] = useState<any>(null);
  const [enr, setEnr] = useState<any[]>([]);
  const [att, setAtt] = useState<any[]>([]);
  const [pay, setPay] = useState<any[]>([]);
  const [byCourse, setByCourse] = useState<any[]>([]);
  const [occ, setOcc] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);
  const [needDemo, setNeedDemo] = useState(false);

  async function load() {
    const [metrics, e, a, p, c, o] = await Promise.all([
      overviewMetrics(), enrollmentTrend(30), attendanceTrend(30),
      paymentTrend(6), studentsByCourse(), groupOccupancy()
    ]);
    setM(metrics); setEnr(e); setAtt(a); setPay(p); setByCourse(c); setOcc(o);
    setNeedDemo(metrics.activeStudents === 0);
  }

  useEffect(() => { load(); }, []);

  async function loadDemo() {
    setBusy(true);
    try { await generateDemoData(); await load(); } finally { setBusy(false); }
  }

  if (!m) return <div className="p-6 text-sm text-graphite/70">Yuklanmoqda...</div>;

  const kpis = [
    { label: "Faol o'quvchilar", value: m.activeStudents, icon: Users, color: "bg-indigo" },
    { label: "Yangi qabullar", value: m.newAdmissions, icon: UserPlus, color: "bg-edu-green" },
    { label: "Faol guruhlar", value: m.activeGroups, icon: Group, color: "bg-amber" },
    { label: "Faol o'qituvchilar", value: m.activeTeachers, icon: GraduationCap, color: "bg-indigo-soft" },
    { label: "Bugungi darslar", value: m.todaysLessons, icon: Calendar, color: "bg-graphite" },
    { label: "Davomat darajasi", value: `${m.attendanceRate}%`, icon: CheckCircle2, color: "bg-edu-green" },
    { label: "Qarzdorlik", value: new Intl.NumberFormat("uz-UZ").format(m.outstanding) + " UZS", icon: Wallet, color: "bg-edu-red" },
    { label: "Oylik tushum", value: new Intl.NumberFormat("uz-UZ").format(m.monthlyRevenue) + " UZS", icon: TrendingUp, color: "bg-indigo-deep" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-graphite dark:text-white">Umumiy ko'rinish</h1>
          <p className="text-sm text-graphite/70 dark:text-white/70">EduCRM — Every student. Every class. One connected system.</p>
        </div>
        {needDemo && (
          <Button onClick={loadDemo} disabled={busy}>
            <Database size={16} /> Demo ma'lumotlarni yuklash
          </Button>
        )}
      </div>

      {needDemo && (
        <Card>
          <EmptyState
            title="Hozircha ma'lumot yo'q"
            description="Boshlash uchun demo ma'lumotlarni yuklang yoki qo'lda o'quvchi qo'shing."
            action={<Button onClick={loadDemo} disabled={busy}>Demo ma'lumotlarni yuklash</Button>}
          />
        </Card>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {kpis.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color} text-white`}>
              <Icon size={18} />
            </div>
            <div>
              <p className="text-xs text-graphite/60 dark:text-white/60">{label}</p>
              <p className="text-lg font-bold text-graphite dark:text-white">{value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle>O'quvchilar o'sish trendi (30 kun)</CardTitle>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={enr}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#3B3B98" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardTitle>Davomat trendi (30 kun, %)</CardTitle>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={att}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="rate" stroke="#1FBF75" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardTitle>To'lovlar trendi (6 oy)</CardTitle>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pay}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="amount" fill="#3B3B98" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardTitle>Kurslar bo'yicha o'quvchilar</CardTitle>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCourse}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#1FBF75" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <CardTitle>Guruhlar bandligi</CardTitle>
        <div className="mt-3 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={occ}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="occupied" fill="#3B3B98" radius={[6, 6, 0, 0]} />
              <Bar dataKey="capacity" fill="#C7C9F4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
