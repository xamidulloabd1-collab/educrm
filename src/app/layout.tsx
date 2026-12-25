import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "EduCRM — Every student. Every class. One connected system.", description: "Education management & CRM platform" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="uz" suppressHydrationWarning><body><AppShell>{children}</AppShell></body></html>;
}
