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
  gender: number; // 0=หญิง, 1=ชาย
  age: number;
  bmi: number; // ดัชนีมวลกาย (BMI)
  sbp: number; // ความดันตัวบน (Systolic Blood Pressure)
  dbp: number; // ความดันตัวล่าง (Diastolic Blood Pressure)
  fbs: number; // น้ำตาลในเลือด (Fasting Blood Sugar)
  cholesterol: number; // คอเลสเตอรอลรวม (Total Cholesterol)
  triglycerides: number; // ไตรกลีเซอไรด์ (Triglycerides)
  hdl: number; // HDL (High-Density Lipoprotein)
  ldl: number; // LDL (Low-Density Lipoprotein)
  smoking: number; // 0=ไม่สูบ, 1=สูบ
  alcohol: number; // 0=ไม่ดื่ม, 1=ดื่ม
};

// [แก้] วัน 2: ค่าคงที่ของโมเดลคุณ คัดลอกจาก model.md (ตัวเลขนี้เป็นโมเดลจำลองเพื่อการศึกษาของผู้สอน)
export const MODEL_VERSION = "DM-LOGIT-V1";
export const RISK_CUTOFF = 0.46; // ตั้งแต่ค่านี้ขึ้นไป = ระดับ HIGH
export const MODERATE_CUTOFF = 0.2; // ตั้งแต่ค่านี้ขึ้นไป = ระดับ MODERATE // ! [ถาม]
export const INTERCEPT = -6.215;

// [แก้] วัน 2: น้ำหนักของแต่ละช่อง (ยิ่งมาก ช่องนั้นยิ่งดันความเสี่ยงขึ้น ค่าติดลบ = ช่วยลดความเสี่ยง)
export const FAMILY_WEIGHT: Record<FamilyHistory, number> = {
  NONE: 0,
  SECOND_DEGREE: 0.55,
  FIRST_DEGREE: 1.05,
};
export const WEIGHT = {
  gender: 0.910, // 0=หญิง, 1=ชาย
  age: 0.083, // ต่อปี
  bmi: -0.143, // ต่อหน่วย BMI ที่เกินค่าอ้างอิง
  sbp: 0.020, // ต่อหน่วย SBP ที่เกินค่าอ้างอิง
  dbp: 0.055, // ต่อหน่วย DBP ที่เกินค่าอ้างอิง
  fbs: 0.011, // ต่อหน่วย FBS ที่เกินค่าอ้างอิง
  cholesterol: 0.003, // คอเลสเตอรอลรวม (Total Cholesterol)
  triglycerides: 0.002, // ไตรกลีเซอไรด์ (Triglycerides)
  hdl: 0.012, // HDL (High-Density Lipoprotein)
  ldl: 0.004, // LDL (Low-Density Lipoprotein)
  smoking: 0.792, // 0=ไม่สูบ, 1=สูบ
  alcohol: 1.240, // 0=ไม่ดื่ม, 1=ดื่ม
};
// ค่าอ้างอิงของช่องตัวเลข: น้ำหนักคูณกับ "ส่วนที่เกินค่านี้"
export const REFERENCE = { sbp: 0, dbp: 0, fbs: 0, cholesterol: 0, triglycerides: 0, hdl: 0, ldl: 0 };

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
    { key: "gender", label: "เพศ", value: WEIGHT.gender * input.gender },
    { key: "age", label: "อายุ", value: WEIGHT.age * input.age },
    { key: "sbp", label: "ความดันตัวบน (SBP)", value: WEIGHT.sbp * (input.sbp - REFERENCE.sbp) },
    { key: "dbp", label: "ความดันตัวล่าง (DBP)", value: WEIGHT.dbp * (input.dbp - REFERENCE.dbp) },
    { key: "fbs", label: "น้ำตาลในเลือด (FBS)", value: WEIGHT.fbs * (input.fbs - REFERENCE.fbs) },
    { key: "cholesterol", label: "คอเลสเตอรอลรวม", value: WEIGHT.cholesterol * (input.cholesterol - REFERENCE.cholesterol) },
    { key: "triglycerides", label: "ไตรกลีเซอไรด์", value: WEIGHT.triglycerides * (input.triglycerides - REFERENCE.triglycerides) },
    { key: "hdl", label: "HDL", value: WEIGHT.hdl * (input.hdl - REFERENCE.hdl) },
    { key: "ldl", label: "LDL", value: WEIGHT.ldl * (input.ldl - REFERENCE.ldl) },
    { key: "smoking", label: "สูบบุหรี่", value: WEIGHT.smoking * input.smoking },
    { key: "alcohol", label: "ดื่มแอลกอฮอล์", value: WEIGHT.alcohol * input.alcohol },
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
  console.log("calculateProbability", { zScore, p, rounded: Math.round(p * 1000) / 1000 });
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
