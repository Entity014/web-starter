// PURE: ห้าม import Prisma, Next หรือ React ในไฟล์นี้

export type RiskLevel = "LOW" | "MODERATE" | "HIGH";
export type FamilyHistory = "NONE" | "SECOND_DEGREE" | "FIRST_DEGREE";

export type DiabetesInput = {
  age: number;
  familyHistory: FamilyHistory;
  bmi: number;
  waistCm: number;
  hypertension: boolean;
  dailyActivity: boolean;
  dailyVeggies: boolean;
};

export type FactorImpact = {
  key: string;
  label: string;
  contribution: number;
  direction: "risk" | "protective" | "neutral";
};

// โมเดลจำลองเพื่อการศึกษา (อ้างอิงแนวคิด Logistic Regression จากตัวแปรคัดกรองเบาหวาน)
export const MODEL_VERSION = "DM-LOGIT-V1";
export const RISK_CUTOFF = 0.35;

const INTERCEPT = -3.8;

const FAMILY_COEFF: Record<FamilyHistory, number> = {
  NONE: 0,
  SECOND_DEGREE: 0.55,
  FIRST_DEGREE: 1.05,
};

/** คำนวณค่า Z-score และสัดส่วนผลกระทบของแต่ละตัวแปร */
export function calculateZScore(input: DiabetesInput): number {
  const z =
    INTERCEPT +
    0.035 * input.age +
    FAMILY_COEFF[input.familyHistory] +
    0.085 * (input.bmi - 22) +
    0.025 * (input.waistCm - 80) +
    (input.hypertension ? 0.85 : 0) +
    (input.dailyActivity ? -0.45 : 0) +
    (input.dailyVeggies ? -0.25 : 0);

  return Math.round(z * 1000) / 1000;
}

/** แปลง Z-score เป็นความน่าจะเป็น (0.000 - 1.000) ด้วย Sigmoid */
export function calculateProbability(zScore: number): number {
  const p = 1 / (1 + Math.exp(-zScore));
  return Math.round(p * 1000) / 1000;
}

export function predictDiabetesRisk(input: DiabetesInput): {
  zScore: number;
  probability: number;
  riskLevel: RiskLevel;
} {
  const zScore = calculateZScore(input);
  const probability = calculateProbability(zScore);
  return {
    zScore,
    probability,
    riskLevel: classifyDiabetesRisk(probability),
  };
}

/** จัดระดับความเสี่ยง: ขอบล่างนับรวม (probability >= 0.35 -> HIGH) */
export function classifyDiabetesRisk(probability: number): RiskLevel {
  if (probability >= RISK_CUTOFF) return "HIGH";
  if (probability >= 0.2) return "MODERATE";
  return "LOW";
}

/** เรียงลำดับปัจจัยที่มีผลต่อคะแนน Z มากที่สุดเพื่อแสดงบนกราฟอธิบายผล */
export function calculateFactorImpacts(input: DiabetesInput): FactorImpact[] {
  const raw: { key: string; label: string; contribution: number }[] = [
    { key: "age", label: "อายุ", contribution: Math.round(0.035 * input.age * 100) / 100 },
    {
      key: "familyHistory",
      label: "ประวัติครอบครัว",
      contribution: FAMILY_COEFF[input.familyHistory],
    },
    { key: "bmi", label: "ดัชนีมวลกาย (BMI)", contribution: Math.round(0.085 * (input.bmi - 22) * 100) / 100 },
    { key: "waistCm", label: "รอบเอว", contribution: Math.round(0.025 * (input.waistCm - 80) * 100) / 100 },
    { key: "hypertension", label: "ความดันโลหิตสูง", contribution: input.hypertension ? 0.85 : 0 },
    { key: "dailyActivity", label: "ออกกำลังกายสม่ำเสมอ", contribution: input.dailyActivity ? -0.45 : 0 },
    { key: "dailyVeggies", label: "กินผักผลไม้ทุกวัน", contribution: input.dailyVeggies ? -0.25 : 0 },
  ];

  return raw
    .map((item) => ({
      ...item,
      direction:
        item.contribution > 0.01
          ? ("risk" as const)
          : item.contribution < -0.01
            ? ("protective" as const)
            : ("neutral" as const),
    }))
    .sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
}
