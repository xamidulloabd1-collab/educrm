"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAppStore } from "@/store/appStore";
import { listOrganizations, createOrganization } from "@/lib/services/organizationService";
import { resetDemoData } from "@/lib/db/demo";
import type { Organization } from "@/types";

export default function SettingsPage() {
  const { theme, setTheme, language, setLanguage, currentRole, setRole } = useAppStore();
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [form, setForm] = useState({ name: "", address: "", phone: "", email: "", academicYear: "2025-2026", currency: "UZS", timezone: "Asia/Tashkent" });

  async function load() { setOrgs(await listOrganizations()); }
  useEffect(() => { load(); }, []);

  async function createOrg() {
    if (!form.name) return;
    await createOrganization({ ...form, language: "uz", workingDays: [1, 2, 3, 4, 5, 6], defaultLessonDuration: 60 } as any);
    setForm({ name: "", address: "", phone: "", email: "", academicYear: "2025-2026", currency: "UZS", timezone: "Asia/Tashkent" });
    await load();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Sozlamalar</h1>
      <Card><CardTitle>Ko'rinish</CardTitle>
        <div className="mt-3 flex gap-2"><Button variant={theme === "light" ? "primary" : "secondary"} onClick={() => setTheme("light")}>Light</Button><Button variant={theme === "dark" ? "primary" : "secondary"} onClick={() => setTheme("dark")}>Dark</Button></div>
      </Card>
      <Card><CardTitle>Til</CardTitle>
        <div className="mt-3 flex gap-2"><Button variant={language === "uz" ? "primary" : "secondary"} onClick={() => setLanguage("uz")}>UZ</Button><Button variant={language === "ru" ? "primary" : "secondary"} onClick={() => setLanguage("ru")}>RU</Button><Button variant={language === "en" ? "primary" : "secondary"} onClick={() => setLanguage("en")}>EN</Button></div>
      </Card>
      <Card><CardTitle>Rol (demo)</CardTitle>
        <div className="mt-3 flex flex-wrap gap-2">{["owner", "admin", "manager", "teacher", "accountant"].map(r => <Button key={r} variant={currentRole === r ? "primary" : "secondary"} onClick={() => setRole(r as any)}>{r}</Button>)}</div>
      </Card>
      <Card><CardTitle>Organizatsiyalar</CardTitle>
        <div className="mt-3 space-y-2">{orgs.map(o => <div key={o.id} className="rounded border p-2 text-sm">{o.name} — {o.currency} — {o.timezone}</div>)}</div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Input placeholder="Nomi" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Manzil" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          <Input placeholder="Telefon" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <Input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <Button className="mt-3" onClick={createOrg}>Qo'shish</Button>
      </Card>
      <Card><CardTitle>Demo ma'lumotlar</CardTitle>
        <Button variant="danger" className="mt-3" onClick={async () => { if (confirm("Barcha ma'lumotlar o'chiriladi. Davom?")) { await resetDemoData(); location.reload(); } }}>Demo ma'lumotlarni qayta yuklash</Button>
      </Card>
    </div>
  );
}
