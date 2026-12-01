"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { MODEL_VERSION, predictRisk } from "@/lib/risk-model";
import { assessmentSchema } from "@/lib/validation";

export type FormState = {
  errors?: Partial<Record<"age" | "familyHistory" | "bmi" | "waistCm", string[]>>;
  message?: string;
  // ค่าที่ผู้ใช้กรอก ส่งกลับไปใส่ฟอร์มใหม่ เพราะ React ล้างฟอร์มหลัง action ทำงานเสร็จ
  values?: Record<string, string>;
};

// Server Action: ตรวจข้อมูล (Zod) -> คำนวณ (risk-model) -> บันทึก (Prisma) -> ไปหน้าผล
// [แก้] วัน 3: เพิ่ม/ลบช่องใน formData.get(...) และใน type FormState ให้ตรงกับช่องของคุณ และ model ใน prisma/schema.prisma
export async function saveAssessment(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = Object.fromEntries([...formData.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  // ค่าจากฟอร์มเป็นข้อความเสมอ และ checkbox ที่ไม่ติ๊กจะไม่ถูกส่งมา
  const parsed = assessmentSchema.safeParse({
    age: formData.get("age"),
    familyHistory: formData.get("familyHistory"),
    bmi: formData.get("bmi"),
    waistCm: formData.get("waistCm"),
    hypertension: formData.get("hypertension") === "on",
    dailyActivity: formData.get("dailyActivity") === "on",
    dailyVeggies: formData.get("dailyVeggies") === "on",
  });
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const result = predictRisk(parsed.data);

  let id: string;
  try {
    const row = await prisma.assessment.create({
      data: { ...parsed.data, ...result, modelVersion: MODEL_VERSION },
    });
    id = row.id;
  } catch (error) {
    console.error("saveAssessment failed", error);
    return { message: "บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง", values };
  }
  // redirect ต้องอยู่นอก try เพราะมันทำงานโดยโยน error พิเศษออกมา
  redirect(`/result/${id}`);
}
