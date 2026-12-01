import { describe, expect, it } from "vitest";
import { calculateProbability, classifyRisk, predictRisk } from "@/lib/risk-model";

// ค่าที่คาดคิดด้วยมือจากสมการ (ไม่ได้เอาผลจากโค้ดมาใส่) ตัวอย่างของโมเดลเบาหวาน
//   เสี่ยงสูง: z = -3.8 + 0.035*45 + 1.05 + 0.085*(28-22) + 0.025*(95-80) + 0.85 = 0.56  ->  p = 1/(1+e^-0.56) = 0.636
//   เสี่ยงต่ำ: z = -3.8 + 0.035*25 - 0.45 - 0.25 = -3.625  ->  p = 0.026
// [แก้] วัน 2: เมื่อเปลี่ยนน้ำหนักหรือช่องใน risk-model.ts เทสพวกนี้จะเป็นสีแดง ให้คิดค่าใหม่ด้วยมือแล้วแก้ค่าที่คาดให้ตรง (ไม่ใช่เอาผลจากโค้ดมาใส่)
describe("predictRisk", () => {
  it("เคสเสี่ยงสูง ตรงกับที่คิดมือ", () => {
    const r = predictRisk({
      age: 45, familyHistory: "FIRST_DEGREE", bmi: 28, waistCm: 95,
      hypertension: true, dailyActivity: false, dailyVeggies: false,
    });
    expect(r.probability).toBe(0.636);
    expect(r.riskLevel).toBe("HIGH");
  });

  it("เคสเสี่ยงต่ำ ตรงกับที่คิดมือ", () => {
    const r = predictRisk({
      age: 25, familyHistory: "NONE", bmi: 22, waistCm: 80,
      hypertension: false, dailyActivity: true, dailyVeggies: true,
    });
    expect(r.probability).toBe(0.026);
    expect(r.riskLevel).toBe("LOW");
  });
});

describe("เคสขอบของจุดตัด", () => {
  it("ตรงจุดตัด 0.35 เป็น HIGH", () => expect(classifyRisk(0.35)).toBe("HIGH"));
  it("ต่ำกว่าจุดตัดนิดเดียว 0.349 เป็น MODERATE", () => expect(classifyRisk(0.349)).toBe("MODERATE"));
  it("ตรงขอบ 0.20 เป็น MODERATE", () => expect(classifyRisk(0.2)).toBe("MODERATE"));
  it("z = 0 ได้ 0.5", () => expect(calculateProbability(0)).toBe(0.5));
});
