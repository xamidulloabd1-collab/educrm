"use client";
import { cn } from "@/lib/utils/cn";
import { forwardRef, type ButtonHTMLAttributes } from "react";
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: "primary" | "secondary" | "danger" | "ghost"; size?: "sm" | "md" | "lg"; }
export const Button = forwardRef<HTMLButtonElement, Props>(function Button({ className, variant = "primary", size = "md", ...props }, ref) {
  return <button ref={ref} className={cn("inline-flex items-center justify-center gap-2 rounded-lg font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-soft disabled:opacity-50", size === "sm" && "px-3 py-1.5 text-sm", size === "md" && "px-4 py-2 text-sm", size === "lg" && "px-5 py-2.5 text-base", variant === "primary" && "bg-indigo text-white hover:bg-indigo-deep", variant === "secondary" && "bg-porcelain text-graphite hover:bg-lavender/40 dark:bg-graphite dark:text-white", variant === "danger" && "bg-edu-red text-white hover:opacity-90", variant === "ghost" && "hover:bg-porcelain dark:hover:bg-graphite/60", className)} {...props} />;
});
