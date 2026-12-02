import { z } from "zod";

// ตรวจข้อมูลที่ผู้ใช้กรอกที่ฝั่ง server (ห้ามเชื่อว่าฟอร์มในเบราว์เซอร์ตรวจให้แล้ว)
// [แก้] วัน 3: ให้ตรงกับช่องของคุณ ใช้ช่วงค่าและข้อความ error จาก design.md ส่วน 2 ชื่อคีย์ต้องตรงกับ name ในฟอร์ม (AssessForm.tsx)
// ฟอร์มส่งเพศเป็น FEMALE/MALE และสูบบุหรี่/ดื่มเป็น true/false (ตรงกับ enum ในฐานข้อมูล) actions.ts แปลงเป็น 0/1 ให้โมเดลอีกที
const num = (label: string, min: number, max: number, unit: string, int = false) => {
  let s = z.coerce.number({ error: `กรุณากรอก${label}เป็นตัวเลข` });
  if (int) s = s.int(`${label}ต้องเป็นจำนวนเต็ม`);
  return s.min(min, `${label}ต้องอยู่ระหว่าง ${min} - ${max} ${unit}`.trim()).max(max, `${label}ต้องอยู่ระหว่าง ${min} - ${max} ${unit}`.trim());
};

// [แก้] วัน 3: เติมให้ครบทุกช่องของคุณ ใช้ช่วงค่าและข้อความจากตารางใน design.md ส่วน 2
// num(ชื่อที่ใช้ในข้อความ, ต่ำสุด, สูงสุด, หน่วย, ต้องเป็นจำนวนเต็มไหม) ใช้กับช่องตัวเลข
// ตัวอย่างที่เขียนให้แล้ว: gender (ตัวเลือก), age (ตัวเลข), smoking (ใช่/ไม่ใช่) ช่องที่เหลือเขียนตามแบบ age
export const assessmentSchema = z.object({
  gender: z.enum(["FEMALE", "MALE"], { error: "กรุณาเลือกเพศ" }),
  age: num("อายุ", 18, 100, "ปี", true),
  bmi: num("BMI", 12, 80, "kg/m²"),
  sbp: num("ความดันโลหิตตัวบน (SBP)", 70, 250, "mmHg"),
  dbp: num("ความดันโลหิตตัวล่าง (DBP)", 40, 150, "mmHg"),
  fbs: num("ระดับน้ำตาลในเลือด (FBS)", 40, 500, "mg/dL"),
  cholesterol: num("ระดับคอเลสเตอรอล", 80, 500, "mg/dL"),
  triglycerides: num("ระดับไตรกลีเซอไรด์", 20, 1000, "mg/dL"),
  hdl: num("ระดับ HDL", 10, 150, "mg/dL"),
  ldl: num("ระดับ LDL", 20, 400, "mg/dL"),
  // TODO: bmi, sbp, dbp, fbs, cholesterol, triglycerides, hdl, ldl (ช่องตัวเลข ใช้ num(...) ตามแบบ age)
  smoking: z.boolean(),
  alcohol: z.boolean()
  // TODO: alcohol (ใช่/ไม่ใช่ ตามแบบ smoking)
});
