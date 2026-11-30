// ===== โจทย์: เทสฟังก์ชันคำนวณของเรา (การบ้านวัน 1) =====
// เป้าหมาย: เช็คว่า equation.ts ให้ผลตรงกับที่เราคำนวณเอง
// ทำอะไร:
//   1. เลือก input 1 ชุด (ค่าของแต่ละช่องตาม type Input ใน equation.ts)
//   2. คำนวณผลด้วยเครื่องคิดเลขหรือ Excel จากสมการใน model.md
//      ห้ามรันโค้ดแล้วเอาผลมาใส่ ไม่งั้นเทสจะผ่านทั้งที่สูตรผิด
//   3. เปลี่ยน it.todo ด้านล่างเป็น it(...) แล้วใส่ช่องของเราใน calculateRisk({...}) กับผลที่คำนวณเองใน toBeCloseTo(ผล, 3)
//      ตัวอย่างบรรทัดเปรียบเทียบ: expect(calculateRisk({ age: 67, smoker: true })).toBeCloseTo(0.768, 3);
//      (toBeCloseTo = ใกล้เคียงถึงทศนิยม 3 ตำแหน่ง ใช้กับเลขทศนิยมแทน toBe)
// ผ่านเมื่อ: เทสเป็นสีเขียว ถ้าแดง แปลว่าสมการในโค้ดไม่ตรงกับที่คำนวณมือ
//   ให้กลับไปตรวจ equation.ts กับ model.md ว่าใส่ตัวเลขหรือรูปสูตรผิดตรงไหน
// รัน: npx vitest run assignment/day1/homework  (ต้องอยู่ในโฟลเดอร์ web-starter)

import { describe, expect, it } from "vitest";
import { calculateRisk } from "./equation";

describe("สมการของฉัน", () => {
  // เปลี่ยน it.todo ด้านล่างเป็นรูปแบบนี้ (แก้ช่องและตัวเลขเป็นของเรา):
  //
  // it("ตรงกับผลที่คำนวณด้วยมือ", () => {
  //   expect(calculateRisk({ age: 67, smoker: true })).toBeCloseTo(0.768, 3);
  // });
  it.todo("ตรงกับผลที่คำนวณด้วยมือ");
});

// (บรรทัดนี้กัน eslint ฟ้อง import ที่ยังไม่ได้ใช้ ลบได้เมื่อเขียนเทสแล้ว)
void expect;
void calculateRisk;
