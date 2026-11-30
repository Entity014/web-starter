// ===== โจทย์: แล็บโค้ดพื้นฐาน (ทำในคาบ) =====
// เป้าหมาย: เขียนฟังก์ชันง่ายๆ 4 ตัวให้ผ่านไฟล์ทดสอบ basics.test.ts
// ทำอะไร:
//   1. อ่านตัวอย่าง 4 ตัวแรก (double, level, size, sumUpTo) ว่า function / if-else / for ทำงานอย่างไร
//   2. หาโจทย์ 4 ข้อด้านล่าง (square, ageGroup, sumTo, countAbove) แล้วแทนบรรทัด // TODO
//      กับ return ที่อยู่ใต้มัน ด้วยโค้ดของเราเอง ห้ามแก้ชื่อฟังก์ชันหรือ parameter
//   3. รัน npm test ข้อไหนผ่านเป็นสีเขียว ทำจนเขียวครบ 4 ข้อ
// ผ่านเมื่อ: 4 ข้อใน "โจทย์ในแล็บ" ของ basics.test.ts เป็นสีเขียว
//   (ในคาบอย่างน้อย square กับ ageGroup ที่เหลือทำต่อที่บ้านได้)
// รัน: npx vitest run assignment/day1/lab  (ต้องอยู่ในโฟลเดอร์ web-starter)

// ---------- ตัวอย่าง (อ่านแล้วลองแก้ตัวเลขดู) ----------

// function: รับค่าเข้า (x) คืนค่าออก (return)
export function double(x: number): number {
  return x * 2;
}

// if / else: เลือกทางตามเงื่อนไข (>= นับค่าที่เท่ากับขอบด้วย)
export function level(x: number): "LOW" | "HIGH" {
  if (x >= 10) {
    return "HIGH";
  } else {
    return "LOW";
  }
}

// else if: มีมากกว่าสองทาง เงื่อนไขแรกที่เป็นจริงชนะ
export function size(x: number): "S" | "M" | "L" {
  if (x < 10) {
    return "S";
  } else if (x < 100) {
    return "M";
  } else {
    return "L";
  }
}

// for loop: ทำซ้ำ (1 + 2 + ... + n) แล้วคืนผลรวม
export function sumUpTo(n: number): number {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total = total + i;
  }
  return total;
}

// ---------- โจทย์ (แทนที่บรรทัด TODO ด้วยโค้ดของเรา) ----------

// 1. คืนค่า x คูณ x เช่น square(4) ได้ 16
export function square(x: number): number {
  // TODO
  return x * 0;
}

// 2. อายุต่ำกว่า 40 คืน "young" ตั้งแต่ 40 ขึ้นไปคืน "older" (ดูตัวอย่าง level)
export function ageGroup(age: number): "young" | "older" {
  // TODO
  return age > 1000 ? "older" : "young";
}

// 3. คืนผลรวม 1 + 2 + ... + n เช่น sumTo(5) ได้ 15 (ดูตัวอย่าง sumUpTo แต่เขียนเอง)
export function sumTo(n: number): number {
  // TODO
  return n * 0;
}

// 4. นับว่าใน list มีกี่ตัวที่มากกว่าหรือเท่ากับ limit
//    เช่น countAbove([30, 45, 52], 40) ได้ 2 (ใช้ for + if)
export function countAbove(list: number[], limit: number): number {
  // TODO
  return list.length * 0 + limit * 0;
}
