import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { Organization } from "@/types";
export const listOrganizations = () => db.organizations.toArray();
export const getOrganization = (id: string) => db.organizations.get(id);
export async function createOrganization(data: Omit<Organization, "id" | "createdAt" | "updatedAt">): Promise<Organization> {
  const now = Date.now(); const o: Organization = { ...data, id: uid("org"), createdAt: now, updatedAt: now };
  await db.organizations.add(o); return o;
}
export async function ensureDefaultOrganization(): Promise<Organization> {
  const all = await db.organizations.toArray(); if (all.length) return all[0];
  return createOrganization({ name: "EduCRM Demo Center", address: "Toshkent", phone: "+998 90 000 00 00", email: "demo@educrm.local", academicYear: "2025-2026", currency: "UZS", timezone: "Asia/Tashkent", language: "uz", workingDays: [1, 2, 3, 4, 5, 6], defaultLessonDuration: 60 });
}
