import { z } from "zod";

// ตรวจข้อมูลที่ผู้ใช้กรอกที่ฝั่ง server (ห้ามเชื่อว่าฟอร์มในเบราว์เซอร์ตรวจให้แล้ว)
// [แก้] วัน 3: ให้ตรงกับช่องของคุณ ใช้ช่วงค่าและข้อความ error จาก design.md ส่วน 2 ชื่อคีย์ต้องตรงกับ name ในฟอร์มและชื่อช่องใน risk-model.ts
export const assessmentSchema = z.object({
  age: z.coerce
    .number({ error: "กรุณากรอกอายุเป็นตัวเลข" })
    .int("อายุต้องเป็นจำนวนเต็ม")
    .min(18, "อายุต้องอยู่ระหว่าง 18 - 100 ปี")
    .max(100, "อายุต้องอยู่ระหว่าง 18 - 100 ปี"),
  familyHistory: z.enum(["NONE", "SECOND_DEGREE", "FIRST_DEGREE"], {
    error: "กรุณาเลือกประวัติครอบครัว",
  }),
  bmi: z.coerce
    .number({ error: "กรุณากรอกค่า BMI เป็นตัวเลข" })
    .min(12, "ค่า BMI ต้องอยู่ระหว่าง 12 - 80")
    .max(80, "ค่า BMI ต้องอยู่ระหว่าง 12 - 80"),
  waistCm: z.coerce
    .number({ error: "กรุณากรอกรอบเอวเป็นตัวเลข" })
    .min(45, "รอบเอวต้องอยู่ระหว่าง 45 - 180 ซม.")
    .max(180, "รอบเอวต้องอยู่ระหว่าง 45 - 180 ซม."),
  hypertension: z.boolean(),
  dailyActivity: z.boolean(),
  dailyVeggies: z.boolean(),
});
