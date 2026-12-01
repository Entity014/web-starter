import { prisma } from "@/lib/db";
import { MODEL_VERSION, predictRisk, type FamilyHistory } from "@/lib/risk-model";

// API ตัวอย่าง: ดูผลของสมการและบันทึกแถวลงฐานข้อมูลได้โดยไม่ต้องมีฟอร์ม (ฟอร์มจริงทำในวันที่ 3)
//   GET  /api/risk?age=45&familyHistory=FIRST_DEGREE&bmi=28&waistCm=95&hypertension=true  ->  JSON ผลของสมการ
//   POST /api/risk?...(พารามิเตอร์เดียวกัน)  ->  คำนวณแล้วบันทึกแถวใหม่ลงฐานข้อมูล (เรียกจาก DevTools Console: fetch("/api/risk?age=45...", { method: "POST" }))
// ยังไม่ตรวจค่าและไม่ล็อกอิน เป็นของชั่วคราวสำหรับดูผล (วันที่ 3 ใช้ฟอร์ม + Zod + Server Action แทน และลบไฟล์นี้)
// [แก้] วัน 2: เปลี่ยนชื่อพารามิเตอร์ให้ตรงกับช่องของคุณ และช่องใน data: {...} ให้ตรงกับ model Assessment ใน prisma/schema.prisma

function readInput(request: Request) {
  const p = new URL(request.url).searchParams;
  return {
    age: Number(p.get("age")),
    familyHistory: (p.get("familyHistory") ?? "NONE") as FamilyHistory,
    bmi: Number(p.get("bmi")),
    waistCm: Number(p.get("waistCm")),
    hypertension: p.get("hypertension") === "true",
    dailyActivity: p.get("dailyActivity") === "true",
    dailyVeggies: p.get("dailyVeggies") === "true",
  };
}

export async function GET(request: Request) {
  return Response.json(predictRisk(readInput(request)));
}

export async function POST(request: Request) {
  const input = readInput(request);
  const result = predictRisk(input);
  const row = await prisma.assessment.create({ data: { ...input, ...result, modelVersion: MODEL_VERSION } });
  return Response.json({ id: row.id, probability: row.probability });
}
