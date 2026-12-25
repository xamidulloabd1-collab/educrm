"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/appStore";
import { t } from "@/locales";
import { cn } from "@/lib/utils/cn";
import { LayoutDashboard, UserPlus, Users, UserCog, GraduationCap, BookOpen, Group, Calendar, CheckSquare, Wallet, Award, MessageSquare, BarChart3, Settings } from "lucide-react";
const items = [
  { href: "/overview", key: "overview", icon: LayoutDashboard }, { href: "/admissions", key: "admissions", icon: UserPlus },
  { href: "/students", key: "students", icon: Users }, { href: "/parents", key: "parents", icon: UserCog },
  { href: "/teachers", key: "teachers", icon: GraduationCap }, { href: "/courses", key: "courses", icon: BookOpen },
  { href: "/groups", key: "groups", icon: Group }, { href: "/timetable", key: "timetable", icon: Calendar },
  { href: "/attendance", key: "attendance", icon: CheckSquare }, { href: "/payments", key: "payments", icon: Wallet },
  { href: "/academics", key: "academics", icon: Award }, { href: "/communication", key: "communication", icon: MessageSquare },
  { href: "/reports", key: "reports", icon: BarChart3 }, { href: "/settings", key: "settings", icon: Settings }
] as const;
export function Sidebar() {
  const pathname = usePathname(); const lang = useAppStore(s => s.language);
  return <aside className="hidden w-60 shrink-0 flex-col border-r border-lavender/40 bg-white p-4 dark:bg-graphite md:flex">
    <Link href="/overview" className="mb-6 flex items-center gap-2 px-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo font-bold text-white">E</div><span className="text-lg font-bold text-graphite dark:text-white">EduCRM</span></Link>
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">{items.map(({ href, key, icon: Icon }) => { const active = pathname === href || pathname.startsWith(href + "/"); return <Link key={href} href={href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition", active ? "bg-indigo text-white" : "text-graphite hover:bg-porcelain dark:text-white dark:hover:bg-graphite/60")}><Icon size={18} /><span>{t(lang, key as any)}</span></Link>; })}</nav>
  </aside>;
}
