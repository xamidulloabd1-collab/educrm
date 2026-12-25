"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppSettings, UserRole } from "@/types";
interface AppState extends AppSettings {
  setTheme: (t: "light" | "dark") => void; setLanguage: (l: "uz" | "ru" | "en") => void;
  setRole: (r: UserRole) => void; setOrganization: (id?: string) => void; setOnboardingDone: (v: boolean) => void;
}
export const useAppStore = create<AppState>()(persist((set) => ({
  theme: "light", language: "uz", currentRole: "owner", currentOrganizationId: undefined, onboardingDone: false,
  setTheme: (theme) => set({ theme }), setLanguage: (language) => set({ language }),
  setRole: (currentRole) => set({ currentRole }), setOrganization: (currentOrganizationId) => set({ currentOrganizationId }),
  setOnboardingDone: (onboardingDone) => set({ onboardingDone })
}), { name: "educrm-app" }));
