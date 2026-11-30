// ===== โจทย์: แล็บตรวจข้อมูลด้วย Zod (ทำในคาบวัน 3) =====
// เป้าหมาย: เขียนตัวตรวจข้อมูลฟอร์มด้วย Zod ที่คืน error ภาษาคนอ่านรู้เรื่อง ผ่านไฟล์ทดสอบ validate.test.ts
// ทำอะไร:
//   1. อ่านตัวอย่าง parseWeight: ฟอร์มส่งทุกอย่างมาเป็นข้อความ (string) จึงแปลงเป็นตัวเลขก่อนตรวจช่วง
//      ช่องว่างและตัวอักษรต้องไม่ผ่าน (ระวัง: Number("") ได้ 0 ถ้าไม่ตรวจว่าไม่ว่าง จะผ่านผิด)
//   2. แทนบรรทัด // TODO ของโจทย์ 3 ข้อ (parseAge, parseSmoker, parseForm) ด้วยโค้ดของเราเอง
//      ห้ามแก้ชื่อฟังก์ชันหรือ parameter
//   3. รัน npx vitest run assignment/day3/lab ข้อที่ผ่านเป็นสีเขียว
// ผ่านเมื่อ: โจทย์ใน validate.test.ts ผ่านครบ 3 ข้อ
// รัน: npx vitest run assignment/day3/lab  (ต้องอยู่ในโฟลเดอร์ web-starter)

import { z } from "zod";

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

// ---------- ตัวอย่าง ----------

// ช่วงที่รับ 20 to 300 ข้อความเมื่อผิดบอกว่าที่ถูกคืออะไร
const weightSchema = z
  .string()
  .trim()
  .min(1, "กรุณากรอกน้ำหนัก")
  .transform(Number)
  .pipe(z.number("น้ำหนักต้องเป็นตัวเลข").min(20, "น้ำหนักต้องอยู่ระหว่าง 20 ถึง 300 กก.").max(300, "น้ำหนักต้องอยู่ระหว่าง 20 ถึง 300 กก."));

export function parseWeight(input: string): Parsed<number> {
  const r = weightSchema.safeParse(input);
  return r.success ? { ok: true, value: r.data } : { ok: false, error: r.error.issues[0].message };
}

// ---------- โจทย์ (แทนที่บรรทัด TODO ด้วยโค้ดของเรา) ----------

// 1. parseAge: ข้อความเป็นเลขจำนวนเต็ม 18 ถึง 100 คืน { ok: true, value: เลข }
//    ผิดคืน { ok: false, error: ข้อความ } ข้อความต้องมีคำว่า "อายุ" (ใช้รูปแบบเดียวกับ parseWeight)
//    parseAge("45") ได้ ok 45   parseAge("") / parseAge("abc") / parseAge("17") / parseAge("4.5") ได้ ok false
export function parseAge(input: string): Parsed<number> {
  // TODO
  void input;
  return { ok: false, error: "" };
}

// 2. parseSmoker: "yes" คืน value true, "no" คืน value false อย่างอื่นคืน ok false (ใช้ z.enum)
export function parseSmoker(input: string): Parsed<boolean> {
  // TODO
  void input;
  return { ok: false, error: "" };
}

// 3. parseForm: รับ { age, smoker } (เป็นข้อความทั้งคู่) ตรวจทั้งสองช่อง
//    ถูกทั้งคู่คืน { ok: true, value: { age: เลข, smoker: true/false } }
//    ผิดคืน { ok: false, errors: { age?: ข้อความ, smoker?: ข้อความ } } เฉพาะช่องที่ผิด
//    (ใช้ parseAge กับ parseSmoker ที่เขียนไว้ข้างบน)
export type FormResult =
  | { ok: true; value: { age: number; smoker: boolean } }
  | { ok: false; errors: { age?: string; smoker?: string } };

export function parseForm(input: { age: string; smoker: string }): FormResult {
  // TODO
  void input;
  return { ok: false, errors: {} };
}
