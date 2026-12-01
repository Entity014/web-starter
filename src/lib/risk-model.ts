// PURE: ห้าม import Prisma, Next หรือ React ในไฟล์นี้ (ทดสอบง่าย และรันได้ทั้งฝั่ง server และเบราว์เซอร์)
//
// ===== โมเดลความเสี่ยง (ตัวอย่าง: เบาหวานชนิดที่ 2) =====
// นี่คือโมเดลตัวอย่างของผู้สอน เว็บทั้งเว็บ (ฟอร์ม ผลสด หน้าผล ประวัติ) ใช้ไฟล์นี้เป็นตัวคำนวณ
// วันที่ 2: แก้ไฟล์นี้ให้เป็นโมเดลของคุณ (ช่อง น้ำหนักของแต่ละช่อง จุดตัด) แล้วแก้ tests/risk-model.test.ts ให้ตรง
// ทุกจุดที่ต้องแก้มีเครื่องหมาย [แก้] ค้นหาคำว่า "[แก้]" ได้ทั้งโปรเจกต์

export type RiskLevel = "LOW" | "MODERATE" | "HIGH";
export type FamilyHistory = "NONE" | "SECOND_DEGREE" | "FIRST_DEGREE";

// [แก้] วัน 2: ช่องข้อมูลที่รับเข้ามา ให้ตรงกับตารางใน design.md ส่วน 2 (ชื่อ ชนิด)
// ถ้าแก้ที่นี่ ต้องแก้ที่อื่นให้ตรงกันด้วย: prisma/schema.prisma, src/lib/validation.ts, src/app/assess/AssessForm.tsx, src/app/assess/actions.ts
export type RiskInput = {
  age: number;
  familyHistory: FamilyHistory;
  bmi: number;
  waistCm: number;
  hypertension: boolean;
  dailyActivity: boolean;
  dailyVeggies: boolean;
};

// [แก้] วัน 2: ค่าคงที่ของโมเดลคุณ คัดลอกจาก model.md (ตัวเลขนี้เป็นโมเดลจำลองเพื่อการศึกษาของผู้สอน)
export const MODEL_VERSION = "DM-LOGIT-V1";
export const RISK_CUTOFF = 0.35; // ตั้งแต่ค่านี้ขึ้นไป = ระดับ HIGH
export const MODERATE_CUTOFF = 0.2; // ตั้งแต่ค่านี้ขึ้นไป = ระดับ MODERATE
export const INTERCEPT = -3.8;

// [แก้] วัน 2: น้ำหนักของแต่ละช่อง (ยิ่งมาก ช่องนั้นยิ่งดันความเสี่ยงขึ้น ค่าติดลบ = ช่วยลดความเสี่ยง)
export const FAMILY_WEIGHT: Record<FamilyHistory, number> = {
  NONE: 0,
  SECOND_DEGREE: 0.55,
  FIRST_DEGREE: 1.05,
};
export const WEIGHT = {
  age: 0.035, // ต่อปี
  bmi: 0.085, // ต่อหน่วย BMI ที่เกินค่าอ้างอิง
  waistCm: 0.025, // ต่อซม. ที่เกินค่าอ้างอิง
  hypertension: 0.85, // ถ้าเป็น
  dailyActivity: -0.45, // ถ้าทำ (ติดลบ = ลดความเสี่ยง)
  dailyVeggies: -0.25, // ถ้าทำ
};
// ค่าอ้างอิงของช่องตัวเลข: น้ำหนักคูณกับ "ส่วนที่เกินค่านี้"
export const REFERENCE = { bmi: 22, waistCm: 80 };

export type FactorImpact = {
  key: string;
  label: string;
  contribution: number;
  direction: "risk" | "protective" | "neutral";
};

/** ส่วนร่วมของแต่ละช่องต่อคะแนน Z (ใช้ทั้งรวมเป็น Z และแสดงกราฟน้ำหนักปัจจัย) */
function contributions(input: RiskInput): { key: string; label: string; value: number }[] {
  // [แก้] วัน 2: ให้ตรงกับช่องและสมการของคุณ (หนึ่งแถว = หนึ่งช่อง)
  return [
    { key: "age", label: "อายุ", value: WEIGHT.age * input.age },
    { key: "familyHistory", label: "ประวัติครอบครัว", value: FAMILY_WEIGHT[input.familyHistory] },
    { key: "bmi", label: "ดัชนีมวลกาย (BMI)", value: WEIGHT.bmi * (input.bmi - REFERENCE.bmi) },
    { key: "waistCm", label: "รอบเอว", value: WEIGHT.waistCm * (input.waistCm - REFERENCE.waistCm) },
    { key: "hypertension", label: "ความดันโลหิตสูง", value: input.hypertension ? WEIGHT.hypertension : 0 },
    { key: "dailyActivity", label: "ออกกำลังกายสม่ำเสมอ", value: input.dailyActivity ? WEIGHT.dailyActivity : 0 },
    { key: "dailyVeggies", label: "กินผักผลไม้ทุกวัน", value: input.dailyVeggies ? WEIGHT.dailyVeggies : 0 },
  ];
}

/** คะแนน Z = ค่าคงที่ + ส่วนร่วมของทุกช่อง (ปัด 3 ตำแหน่ง) */
export function calculateZScore(input: RiskInput): number {
  const z = contributions(input).reduce((sum, c) => sum + c.value, INTERCEPT);
  return Math.round(z * 1000) / 1000;
}

/** แปลง Z เป็นความน่าจะเป็น 0 ถึง 1 ด้วยสูตร Sigmoid (ปัด 3 ตำแหน่ง) */
export function calculateProbability(zScore: number): number {
  const p = 1 / (1 + Math.exp(-zScore));
  return Math.round(p * 1000) / 1000;
}

/** จัดระดับ: ขอบล่างนับรวม (probability >= RISK_CUTOFF เป็น HIGH) */
export function classifyRisk(probability: number): RiskLevel {
  if (probability >= RISK_CUTOFF) return "HIGH";
  if (probability >= MODERATE_CUTOFF) return "MODERATE";
  return "LOW";
}

export function predictRisk(input: RiskInput): { zScore: number; probability: number; riskLevel: RiskLevel } {
  const zScore = calculateZScore(input);
  const probability = calculateProbability(zScore);
  return { zScore, probability, riskLevel: classifyRisk(probability) };
}

/** เรียงปัจจัยที่มีผลต่อ Z มากที่สุดก่อน เพื่อแสดงกราฟอธิบายผล */
export function calculateFactorImpacts(input: RiskInput): FactorImpact[] {
  return contributions(input)
    .map((c) => {
      const contribution = Math.round(c.value * 100) / 100;
      return {
        key: c.key,
        label: c.label,
        contribution,
        direction: contribution > 0.01 ? ("risk" as const) : contribution < -0.01 ? ("protective" as const) : ("neutral" as const),
      };
    })
    .sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
}
