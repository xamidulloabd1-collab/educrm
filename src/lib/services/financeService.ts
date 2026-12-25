import { db } from "@/lib/db";
import { uid } from "@/lib/utils/cn";
import type { PaymentTransaction, StudentCharge } from "@/types";
export const listPayments = () => db.payments.toArray();
export const listCharges = () => db.charges.toArray();
export async function addCharge(data: Omit<StudentCharge, "id" | "createdAt">): Promise<StudentCharge> {
  const c: StudentCharge = { ...data, id: uid("chg"), createdAt: Date.now() }; await db.charges.add(c); return c;
}
export async function addPayment(data: Omit<PaymentTransaction, "id" | "createdAt">): Promise<PaymentTransaction> {
  const p: PaymentTransaction = { ...data, id: uid("pay"), createdAt: Date.now() }; await db.payments.add(p); return p;
}
export async function studentBalance(studentId: string) {
  const charges = await db.charges.where("studentId").equals(studentId).toArray();
  const payments = await db.payments.where("studentId").equals(studentId).toArray();
  const totalCharges = charges.reduce((s, c) => s + c.amount - (c.discount || 0) + (c.adjustment || 0), 0);
  const totalPayments = payments.reduce((s, p) => s + p.amount, 0);
  return { charges: totalCharges, payments: totalPayments, balance: totalCharges - totalPayments };
}
