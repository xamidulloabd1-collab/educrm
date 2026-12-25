import { cn } from "@/lib/utils/cn";
import type { HTMLAttributes } from "react";
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={cn("rounded-xl border border-lavender/40 bg-white p-4 shadow-sm dark:bg-graphite", className)} {...props} />; }
export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) { return <h3 className={cn("text-base font-semibold text-graphite dark:text-white", className)} {...props} />; }
