// ===== ไฟล์ทดสอบของแล็บโค้ดพื้นฐาน: ไม่ต้องแก้ไฟล์นี้ =====
// เป้าหมาย: ตรวจว่าฟังก์ชันที่เราเขียนใน basics.ts ให้ผลถูก
// ทำอะไร: เขียนโจทย์ใน basics.ts แล้วรัน npm test ที่นี่ ข้อที่ยังไม่ทำเป็นสีแดงตามปกติ
//   ข้อที่ผ่านเป็นสีเขียว อ่านข้อความสีแดงเพื่อดูว่าค่าที่ได้ (received) ต่างจากที่ควรได้ (expected) อย่างไร
// ผ่านเมื่อ: กลุ่ม "โจทย์ในแล็บ" ผ่านครบ 4 ข้อ

import { describe, expect, it } from "vitest";
import { ageGroup, countAbove, double, level, size, square, sumTo, sumUpTo } from "./basics";

describe("ตัวอย่าง (ผ่านอยู่แล้ว)", () => {
  it("ตัวดำเนินการ + - * / % **", () => {
    const a = 7;
    let b = 2;
    b = b + 1; // let เปลี่ยนค่าได้ const เปลี่ยนไม่ได้
    expect(a + b).toBe(10);
    expect(a * b).toBe(21);
    expect(a / 2).toBe(3.5);
    expect(a % 2).toBe(1); // เศษจากการหาร
    expect(2 ** 3).toBe(8); // ยกกำลัง
  });

  it('ข้อความ: + ต่อข้อความ ไม่ใช่บวกเลข "45" + 1', () => {
    expect("45" + 1).toBe("451");
    expect(Number("45") + 1).toBe(46); // แปลงเป็นตัวเลขก่อน
  });

  it("print: console.log โชว์ค่าใน terminal", () => {
    console.log("สวัสดี", 1 + 2); // ดูผลตอนรัน npm test
    expect(true).toBe(true);
  });

  it("double (function)", () => {
    expect(double(5)).toBe(10);
  });

  it("size (else if)", () => {
    expect(size(5)).toBe("S");
    expect(size(10)).toBe("M");
    expect(size(100)).toBe("L");
  });

  it("level (if / else)", () => {
    expect(level(10)).toBe("HIGH");
    expect(level(9)).toBe("LOW");
  });

  it("sumUpTo (for loop)", () => {
    expect(sumUpTo(4)).toBe(10);
  });
});

describe("โจทย์ในแล็บ (เขียนใน basics.ts)", () => {
  it("1. square(4) คือ 16", () => {
    expect(square(4)).toBe(16);
    expect(square(0)).toBe(0);
  });

  it("2. ageGroup: ต่ำกว่า 40 คือ young, 40 ขึ้นไปคือ older", () => {
    expect(ageGroup(39)).toBe("young");
    expect(ageGroup(40)).toBe("older");
  });

  it("3. sumTo(5) คือ 15", () => {
    expect(sumTo(5)).toBe(15);
    expect(sumTo(1)).toBe(1);
  });

  it("4. countAbove([30, 45, 52], 40) คือ 2", () => {
    expect(countAbove([30, 45, 52], 40)).toBe(2);
    expect(countAbove([], 40)).toBe(0);
  });
});
