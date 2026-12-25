"use client";
import { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useAppStore } from "@/store/appStore";
import { ensureDefaultOrganization } from "@/lib/services/organizationService";
export function AppShell({ children }: { children: React.ReactNode }) {
  const theme = useAppStore(s => s.theme); const setOrganization = useAppStore(s => s.setOrganization);
  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); }, [theme]);
  useEffect(() => { ensureDefaultOrganization().then(o => setOrganization(o.id)).catch(() => {}); }, [setOrganization]);
  return <div className="flex min-h-screen bg-porcelain dark:bg-[#14162B]"><Sidebar /><div className="flex min-w-0 flex-1 flex-col"><Header /><main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main></div></div>;
}
