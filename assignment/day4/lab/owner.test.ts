// ===== ไฟล์ทดสอบของแล็บข้อมูลรายคน: ไม่ต้องแก้ไฟล์นี้ =====
// เป้าหมาย: ตรวจฟังก์ชันใน owner.ts
// ทำอะไร: เปลี่ยน describe.skip("โจทย์ในแล็บ...") ด้านล่างเป็น describe(...) ตอนเริ่มแล็บ (ก่อนหน้านั้นข้ามไว้ เพื่อไม่ให้ npm test แดงตั้งแต่วันแรก) แล้วเขียนโจทย์ใน owner.ts แล้วรัน npx vitest run assignment/day4/lab ข้อที่ยังไม่ทำเป็นสีแดงตามปกติ
// ผ่านเมื่อ: กลุ่ม "โจทย์ในแล็บ" ผ่านครบ 4 ข้อ

import { describe, expect, it } from "vitest";
import { canView, countByUser, latestOf, newestFirst, onlyMine, type Rec } from "./owner";

const data: Rec[] = [
  { id: "a1", userId: "u1", value: 10, at: 1 },
  { id: "a2", userId: "u1", value: 20, at: 3 },
  { id: "a3", userId: "u2", value: 30, at: 2 },
];

describe("ตัวอย่าง (ผ่านอยู่แล้ว)", () => {
  it("newestFirst เรียงใหม่สุดก่อน และไม่แก้ array เดิม", () => {
    expect(newestFirst(data).map((r) => r.id)).toEqual(["a2", "a3", "a1"]);
    expect(data.map((r) => r.id)).toEqual(["a1", "a2", "a3"]);
  });
});

describe.skip("โจทย์ในแล็บ (เขียนใน owner.ts)", () => {
  it("1. onlyMine เห็นเฉพาะของตัวเอง", () => {
    expect(onlyMine(data, "u1").map((r) => r.id)).toEqual(["a1", "a2"]);
    expect(onlyMine(data, "u2").map((r) => r.id)).toEqual(["a3"]);
    expect(onlyMine(data, "nobody")).toEqual([]);
  });

  it("2. canView ต้องเป็นเจ้าของเท่านั้น", () => {
    expect(canView(data[0], "u1")).toBe(true);
    expect(canView(data[0], "u2")).toBe(false);
    expect(canView(undefined, "u1")).toBe(false);
  });

  it("3. countByUser", () => {
    expect(countByUser(data)).toEqual({ u1: 2, u2: 1 });
    expect(countByUser([])).toEqual({});
  });

  it("4. latestOf", () => {
    expect(latestOf(data, "u1")?.id).toBe("a2");
    expect(latestOf(data, "u2")?.id).toBe("a3");
    expect(latestOf(data, "nobody")).toBeUndefined();
  });
});
