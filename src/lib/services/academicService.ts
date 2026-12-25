import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { AcademicAssessment, AcademicResult } from "@/types";
export const listAssessments = () => db.assessments.toArray();
export const listResults = () => db.results.toArray();
export async function createAssessment(data: Omit<AcademicAssessment, "id" | "createdAt">): Promise<AcademicAssessment> {
  const a: AcademicAssessment = { ...data, id: uid("asm"), createdAt: Date.now() }; await db.assessments.add(a); return a;
}
export async function recordResult(data: Omit<AcademicResult, "id" | "createdAt">): Promise<AcademicResult> {
  const r: AcademicResult = { ...data, id: uid("res"), createdAt: Date.now() }; await db.results.add(r); return r;
}
export function averageScore(results: AcademicResult[], assessments: AcademicAssessment[]): number {
  if (!results.length) return 0; let total = 0, cnt = 0;
  for (const r of results) { const a = assessments.find(x => x.id === r.assessmentId); if (!a) continue; total += (r.score / a.maxScore) * 100; cnt++; }
  return cnt ? Math.round(total / cnt) : 0;
}
