"use client";
import { useAppStore } from "@/store/appStore";
import { Bell, Moon, Sun, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { useState } from "react";
export function Header() {
  const { theme, setTheme, language, setLanguage, currentRole, setRole } = useAppStore();
  const [q, setQ] = useState("");
  return <header className="flex items-center gap-3 border-b border-lavender/40 bg-white px-4 py-3 dark:bg-graphite">
    <div className="relative max-w-md flex-1"><Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-graphite/50" /><Input value={q} onChange={e => setQ(e.target.value)} placeholder="Qidirish..." className="pl-9" /></div>
    <Select value={currentRole} onChange={e => setRole(e.target.value as any)} className="w-40"><option value="owner">Owner</option><option value="admin">Admin</option><option value="manager">Manager</option><option value="teacher">Teacher</option><option value="accountant">Accountant</option></Select>
    <Select value={language} onChange={e => setLanguage(e.target.value as any)} className="w-20"><option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option></Select>
    <Button variant="ghost" size="sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Tema">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</Button>
    <Button variant="ghost" size="sm" aria-label="Bildirishnomalar"><Bell size={18} /></Button>
    <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-indigo text-sm font-semibold text-white sm:flex">AD</div>
  </header>;
}
