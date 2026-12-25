"use client";
import { cn } from "@/lib/utils/cn";
import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...props }, ref) {
  return <input ref={ref} className={cn("w-full rounded-lg border border-lavender/60 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-soft dark:bg-graphite dark:text-white", className)} {...props} />;
});
export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select({ className, children, ...props }, ref) {
  return <select ref={ref} className={cn("w-full rounded-lg border border-lavender/60 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-soft dark:bg-graphite dark:text-white", className)} {...props}>{children}</select>;
});
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn("w-full rounded-lg border border-lavender/60 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-soft dark:bg-graphite dark:text-white", className)} {...props} />;
});
