import { describe, expect, it } from "vitest";
import { assessmentSchema } from "@/lib/validation";

const ok = {
  age: "45", familyHistory: "FIRST_DEGREE", bmi: "28", waistCm: "95",
  hypertension: true, dailyActivity: false, dailyVeggies: false,
};

// [แก้] วัน 3: เมื่อเปลี่ยนช่องหรือช่วงค่าใน validation.ts ให้แก้เทสให้ตรง
describe("assessmentSchema", () => {
  it("ข้อความที่เป็นตัวเลขถูกแปลงเป็นเลข", () => {
    const r = assessmentSchema.safeParse(ok);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.age).toBe(45);
  });

  it("ตัวอักษรในช่องตัวเลขไม่ผ่าน และบอกว่าให้กรอกตัวเลข", () => {
    const r = assessmentSchema.safeParse({ ...ok, age: "abc" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toContain("ตัวเลข");
  });

  it("ค่าที่ขอบของช่วงผ่าน และเกินช่วงนิดเดียวไม่ผ่าน", () => {
    expect(assessmentSchema.safeParse({ ...ok, age: "18" }).success).toBe(true);
    expect(assessmentSchema.safeParse({ ...ok, age: "100" }).success).toBe(true);
    expect(assessmentSchema.safeParse({ ...ok, age: "17" }).success).toBe(false);
    expect(assessmentSchema.safeParse({ ...ok, age: "101" }).success).toBe(false);
  });

  it("ช่องว่างไม่ผ่าน", () => {
    expect(assessmentSchema.safeParse({ ...ok, bmi: "" }).success).toBe(false);
  });
});
