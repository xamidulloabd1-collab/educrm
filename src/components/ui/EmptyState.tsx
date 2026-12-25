import type { ReactNode } from "react";
export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <div className="flex flex-col items-center justify-center gap-2 py-12 text-center"><p className="text-base font-medium text-graphite dark:text-white">{title}</p>{description && <p className="max-w-md text-sm text-graphite/70">{description}</p>}{action}</div>;
}
