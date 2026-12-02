"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

// ลบผลประเมิน 1 แถวด้วย id แล้วกลับไปหน้าประวัติ
// ตอนนี้ใครรู้ id ก็ลบได้ (ยังไม่มี login) วันที่ 4 ต้องแก้ให้ลบได้เฉพาะแถวของตัวเอง
export async function deleteAssessment(id: string) {
  await prisma.assessment.deleteMany({ where: { id } });
  redirect("/history");
}
