// ===== ไฟล์ทดสอบของแล็บ Zod: ไม่ต้องแก้ไฟล์นี้ =====
// เป้าหมาย: ตรวจฟังก์ชันใน validate.ts
// ทำอะไร: เปลี่ยน describe.skip("โจทย์ในแล็บ...") ด้านล่างเป็น describe(...) ตอนเริ่มแล็บ (ก่อนหน้านั้นข้ามไว้ เพื่อไม่ให้ npm test แดงตั้งแต่วันแรก) แล้วเขียนโจทย์ใน validate.ts แล้วรัน npx vitest run assignment/day3/lab ข้อที่ยังไม่ทำเป็นสีแดงตามปกติ
// ผ่านเมื่อ: กลุ่ม "โจทย์ในแล็บ" ผ่านครบ 3 ข้อ

import { describe, expect, it } from "vitest";
import { parseAge, parseForm, parseSmoker, parseWeight } from "./validate";

describe("ตัวอย่าง (ผ่านอยู่แล้ว)", () => {
  it("parseWeight: ข้อความที่เป็นตัวเลขแปลงเป็นเลข", () => {
    expect(parseWeight("70")).toEqual({ ok: true, value: 70 });
  });

  it("parseWeight: ว่าง ตัวอักษร และเกินช่วงไม่ผ่าน", () => {
    expect(parseWeight("").ok).toBe(false);
    expect(parseWeight("abc").ok).toBe(false);
    expect(parseWeight("10").ok).toBe(false);
    expect(parseWeight("500").ok).toBe(false);
  });
});

describe.skip("โจทย์ในแล็บ (เขียนใน validate.ts)", () => {
  it("1. parseAge", () => {
    expect(parseAge("45")).toEqual({ ok: true, value: 45 });
    expect(parseAge("18")).toEqual({ ok: true, value: 18 });
    expect(parseAge("100")).toEqual({ ok: true, value: 100 });
    for (const bad of ["", "abc", "17", "101", "4.5"]) {
      const r = parseAge(bad);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error).toContain("อายุ");
    }
  });

  it("2. parseSmoker", () => {
    expect(parseSmoker("yes")).toEqual({ ok: true, value: true });
    expect(parseSmoker("no")).toEqual({ ok: true, value: false });
    expect(parseSmoker("maybe").ok).toBe(false);
    expect(parseSmoker("").ok).toBe(false);
  });

  it("3. parseForm บอกเฉพาะช่องที่ผิด", () => {
    expect(parseForm({ age: "45", smoker: "yes" })).toEqual({ ok: true, value: { age: 45, smoker: true } });
    const r = parseForm({ age: "abc", smoker: "yes" });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.age).toBeTruthy();
      expect(r.errors.smoker).toBeUndefined();
    }
    const both = parseForm({ age: "", smoker: "x" });
    expect(both.ok).toBe(false);
    if (!both.ok) expect(Object.keys(both.errors).sort()).toEqual(["age", "smoker"]);
  });
});
