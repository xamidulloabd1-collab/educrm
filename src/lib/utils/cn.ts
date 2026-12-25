import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function uid(prefix = "id"): string { return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`; }
export function fmtDate(d: string | number | Date): string { return new Date(d).toLocaleDateString(); }
export function fmtMoney(v: number, currency = "UZS"): string {
  return new Intl.NumberFormat("uz-UZ", { style: "currency", currency, maximumFractionDigits: 0 }).format(v);
}
