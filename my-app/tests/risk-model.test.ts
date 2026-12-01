import { describe, expect, it } from "vitest";
import { calculateFactorImpacts, calculateProbability, classifyRisk, predictRisk } from "@/lib/risk-model";

// อินพุตด้านล่างเป็นค่าสมมติที่ผู้สอนตั้งเอง (ไม่ใช่ข้อมูลผู้ป่วยจริง และไม่ได้มาจากงานของผู้เรียน) เทสนี้ตรวจว่าโค้ดคำนวณตรงกับสมการ ไม่ได้ตรวจว่าโมเดลทำนายถูกกับคนจริง
// ค่าที่คาดคิดด้วยมือจากสมการ z = -6.215 + Σ(น้ำหนัก × ค่า) ไม่ได้เอาผลจากโค้ดมาใส่
//   เสี่ยงสูง: gender 1, age 45, bmi 25, sbp 130, dbp 85, fbs 100, chol 200, tg 150, hdl 50, ldl 100, smoking 1, alcohol 1
//     z = -6.215 + 0.910 + 3.735 - 3.575 + 2.6 + 4.675 + 1.1 + 0.6 + 0.3 - 0.6 + 0.4 + 0.792 + 1.24 = 5.962  ->  p = 1/(1+e^-5.962) = 0.997
//   เสี่ยงต่ำ: gender 0, age 20, bmi 35, sbp 100, dbp 60, fbs 80, chol 150, tg 80, hdl 50, ldl 80, smoking 0, alcohol 0
//     z = -6.215 + 0 + 1.66 - 5.005 + 2 + 3.3 + 0.88 + 0.45 + 0.16 - 0.6 + 0.32 = -3.05  ->  p = 0.045
describe("predictRisk", () => {
  it("เคสเสี่ยงสูง ตรงกับที่คิดมือ", () => {
    const r = predictRisk({
      gender: 1, age: 45, bmi: 25, sbp: 130, dbp: 85, fbs: 100, cholesterol: 200, triglycerides: 150, hdl: 50, ldl: 100, smoking: 1, alcohol: 1,
    });
    expect(r.zScore).toBe(5.962);
    expect(r.probability).toBe(0.997);
    expect(r.riskLevel).toBe("HIGH");
  });

  it("เคสเสี่ยงต่ำ ตรงกับที่คิดมือ", () => {
    const r = predictRisk({
      gender: 0, age: 20, bmi: 35, sbp: 100, dbp: 60, fbs: 80, cholesterol: 150, triglycerides: 80, hdl: 50, ldl: 80, smoking: 0, alcohol: 0,
    });
    expect(r.zScore).toBe(-3.05);
    expect(r.probability).toBe(0.045);
    expect(r.riskLevel).toBe("LOW");
  });
});

describe("เคสขอบของจุดตัด", () => {
  it("ตรงจุดตัด 0.46 เป็น HIGH", () => expect(classifyRisk(0.46)).toBe("HIGH"));
  it("ต่ำกว่าจุดตัดนิดเดียว 0.459 เป็น MODERATE", () => expect(classifyRisk(0.459)).toBe("MODERATE"));
  it("ตรงขอบ 0.20 เป็น MODERATE", () => expect(classifyRisk(0.2)).toBe("MODERATE"));
  it("ต่ำกว่าขอบ 0.199 เป็น LOW", () => expect(classifyRisk(0.199)).toBe("LOW"));
  it("z = 0 ได้ 0.5", () => expect(calculateProbability(0)).toBe(0.5));
});

// เทสจากโปสเตอร์ (Adjusted OR และสมการ Final Model): เพิ่มตัวแปรหนึ่งหน่วย odds ต้องคูณด้วย OR นั่นคือ exp(Δz) = OR
describe("น้ำหนักตรงกับ Adjusted OR ในโปสเตอร์", () => {
  const base = {
    gender: 1, age: 45, bmi: 25, sbp: 130, dbp: 85, fbs: 100, cholesterol: 200, triglycerides: 150, hdl: 50, ldl: 100, smoking: 0, alcohol: 0,
  };
  const oddsRatio = (key: keyof typeof base) =>
    Math.exp(predictRisk({ ...base, [key]: base[key] + 1 }).zScore - predictRisk(base).zScore);

  it("BMI +1 หน่วย: OR 0.867", () => expect(oddsRatio("bmi")).toBeCloseTo(0.867, 2));
  it("SBP +1 mmHg: OR 1.020", () => expect(oddsRatio("sbp")).toBeCloseTo(1.02, 2));
  it("DBP +1 mmHg: OR 1.057", () => expect(oddsRatio("dbp")).toBeCloseTo(1.057, 2));
  it("FBS +1 mg/dL: OR 1.011", () => expect(oddsRatio("fbs")).toBeCloseTo(1.011, 2));
  it("สูบบุหรี่: OR 2.208", () => expect(oddsRatio("smoking")).toBeCloseTo(2.208, 2));
  it("Total cholesterol +1 mg/dL: OR 1.003", () => expect(oddsRatio("cholesterol")).toBeCloseTo(1.003, 2));
  it("Triglyceride +1 mg/dL: OR 1.002", () => expect(oddsRatio("triglycerides")).toBeCloseTo(1.002, 2));
  it("HDL-C +1 mg/dL: OR 0.988 (ลดความเสี่ยง)", () => expect(oddsRatio("hdl")).toBeCloseTo(0.988, 2));
  it("LDL-C +1 mg/dL: OR 1.004", () => expect(oddsRatio("ldl")).toBeCloseTo(1.004, 2));
  it("ดื่มแอลกอฮอล์: OR 3.459", () => expect(oddsRatio("alcohol")).toBeCloseTo(3.459, 2));
});

// เคสเพิ่ม (คิดมือจากสมการ ตั้งอินพุตสมมติเอง)
//   กลาง: เคสเสี่ยงต่ำ + สูบบุหรี่ + ดื่ม  z = -3.05 + 0.792 + 1.24 = -1.018  ->  p = 0.265  (อยู่ระหว่าง 0.20 กับ 0.46 = MODERATE)
//   ข้ามจุดตัด: เคสกลางแต่เพิ่มอายุ  อายุ 30: z = -1.018 + 0.083*10 = -0.188 -> p = 0.453 (MODERATE)  อายุ 31: z = -0.105 -> p = 0.474 (HIGH)
const middle = {
  gender: 0, age: 20, bmi: 35, sbp: 100, dbp: 60, fbs: 80, cholesterol: 150, triglycerides: 80, hdl: 50, ldl: 80, smoking: 1, alcohol: 1,
};

describe("เคสเพิ่ม", () => {
  it("เคสกลาง ได้ MODERATE", () => {
    const r = predictRisk(middle);
    expect(r.zScore).toBe(-1.018);
    expect(r.probability).toBe(0.265);
    expect(r.riskLevel).toBe("MODERATE");
  });

  it("อายุ 30 ยังต่ำกว่าจุดตัด 0.46 (MODERATE)", () => {
    const r = predictRisk({ ...middle, age: 30 });
    expect(r.probability).toBe(0.453);
    expect(r.riskLevel).toBe("MODERATE");
  });

  it("อายุ 31 ข้ามจุดตัด 0.46 (HIGH)", () => {
    const r = predictRisk({ ...middle, age: 31 });
    expect(r.probability).toBe(0.474);
    expect(r.riskLevel).toBe("HIGH");
  });

  it("ค่าสุดขอบสูง: ความน่าจะเป็นไม่เกิน 1 (z = 21.762)", () => {
    const r = predictRisk({
      gender: 1, age: 90, bmi: 15, sbp: 220, dbp: 130, fbs: 400, cholesterol: 400, triglycerides: 800, hdl: 20, ldl: 300, smoking: 1, alcohol: 1,
    });
    expect(r.zScore).toBe(21.762);
    expect(r.probability).toBe(1);
    expect(r.riskLevel).toBe("HIGH");
  });

  it("ค่าสุดขอบต่ำ: ความน่าจะเป็นไม่ต่ำกว่า 0 (z = -6.806)", () => {
    const r = predictRisk({
      gender: 0, age: 18, bmi: 45, sbp: 80, dbp: 50, fbs: 60, cholesterol: 100, triglycerides: 40, hdl: 100, ldl: 40, smoking: 0, alcohol: 0,
    });
    expect(r.zScore).toBe(-6.806);
    expect(r.probability).toBe(0.001);
    expect(r.riskLevel).toBe("LOW");
  });
});

describe("calculateFactorImpacts", () => {
  const impacts = calculateFactorImpacts(middle);

  it("เรียงตามขนาดผลมากไปน้อย: BMI (-5.0) ก่อน DBP (3.3)", () => {
    expect(impacts[0].key).toBe("bmi");
    expect(impacts[1].key).toBe("dbp");
  });

  it("BMI และ HDL-C ลดความเสี่ยง ส่วนสูบบุหรี่เพิ่มความเสี่ยง", () => {
    const dir = (key: string) => impacts.find((i) => i.key === key)?.direction;
    expect(dir("bmi")).toBe("protective");
    expect(dir("hdl")).toBe("protective");
    expect(dir("smoking")).toBe("risk");
  });
});
