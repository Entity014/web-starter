"use server";

import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { requireUser } from "@/lib/session";
import { cookies } from "next/headers";

export type PasswordState = {
  errors?: Partial<Record<"currentPassword" | "newPassword" | "confirmPassword", string>>;
  message?: string;
  done?: boolean;
};

export async function changePassword(_prev: PasswordState, formData: FormData): Promise<PasswordState> {
  const user = await requireUser();
  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  const errors: NonNullable<PasswordState["errors"]> = {};
  if (next.length < 8) errors.newPassword = "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
  if (confirm !== next) errors.confirmPassword = "รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน";

  const row = await prisma.user.findUnique({ where: { id: user.id }, select: { passwordHash: true } });
  if (!row || !(await verifyPassword(current, row.passwordHash))) {
    errors.currentPassword = "รหัสผ่านปัจจุบันไม่ถูกต้อง";
  }
  if (Object.keys(errors).length > 0) return { errors };

  try {
    const passwordHash = await hashPassword(next);
    const sessionId = (await cookies()).get("session")?.value;
    await prisma.$transaction([
      prisma.user.update({ where: { id: user.id }, data: { passwordHash } }),
      // Sign out every other device; the current session stays.
      prisma.session.deleteMany({ where: { userId: user.id, NOT: { id: sessionId ?? "" } } }),
    ]);
  } catch (error) {
    console.error("changePassword failed", error);
    return { message: "ไม่สามารถบันทึกข้อมูลได้ กรุณาตรวจสอบการเชื่อมต่อฐานข้อมูล" };
  }
  return { done: true };
}
