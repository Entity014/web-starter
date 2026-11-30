// ===== โจทย์: ฟังก์ชันคำนวณจากสมการของเรา (การบ้านวัน 1) =====
// เป้าหมาย: แปลงสมการใน model.md เป็นฟังก์ชัน calculateRisk ที่รับค่าที่ผู้ใช้กรอก คืนความน่าจะเป็น 0 ถึง 1
// ทำอะไร (ทำตามลำดับ ค้นหา TODO ในไฟล์นี้):
//   1. type Input: เปลี่ยนช่องตัวอย่าง (age, smoker) เป็นช่องของเรา ให้ตรงกับตารางข้อมูลใน design.md
//   2. INTERCEPT และ COEF: ใส่ค่าคงที่และสัมประสิทธิ์ของทุกตัวแปรจาก model.md ให้ครบ
//   3. CUTOFF: ใส่จุดตัดของเรา (ค่าตั้งแต่เท่านี้ขึ้นไปคือกลุ่มเสี่ยงสูง)
//   4. calculateRisk: เขียนบรรทัดรวมค่า z ให้ครบทุกตัวแปร และเลือกรูปสูตรให้ตรงกับสมการของเรา
//      (1 / (1 + e^-z) หรือแบบอื่น ตามที่เขียนใน model.md)
//   5. รัน npm test (ไฟล์ equation.test.ts ต้องผ่าน)
// ผ่านเมื่อ: ไม่เหลือ TODO และ equation.test.ts ผ่าน (รวมเคสที่คำนวณมือของเราเอง)
// รัน: npx vitest run assignment/day1/homework  (ต้องอยู่ในโฟลเดอร์ web-starter)

// แม่แบบฟังก์ชันคำนวณ: เติมตามสมการใน assignment/day1/homework/model.md

// 1. ช่องที่รับเข้า: เติมให้ครบตามตาราง in/out ใน assignment/day1/homework/design.md
//    (ตัวอย่างนี้มี 2 ช่อง ให้ลบหรือแก้เป็นของตัวเอง)
export type Input = {
  age: number; // ปี
  smoker: boolean; // true = สูบ
};

// 2. ตัวเลขจากสมการ: คัดลอกจาก assignment/day1/homework/model.md และเขียนที่มาไว้ในคอมเมนต์
export const INTERCEPT = 0; // TODO: ค่าคงที่ (ถ้าสมการไม่มี ถามผู้เชี่ยวชาญ ห้ามเดา)
export const COEF = {
  age: 0, // TODO: สัมประสิทธิ์ของอายุ
  smoker: 0, // TODO: สัมประสิทธิ์ของการสูบบุหรี่
};

// 3. จุดตัด: ค่าตั้งแต่เท่านี้ขึ้นไปเป็นกลุ่มเสี่ยงสูง (ถามผู้เชี่ยวชาญเรื่องค่าที่เท่ากับจุดตัดพอดี)
export const CUTOFF = 0.5; // TODO

// 4. ฟังก์ชันคำนวณ: รับ Input คืนความน่าจะเป็น 0 ถึง 1
export function calculateRisk(input: Input): number {
  const z =
    INTERCEPT +
    COEF.age * input.age +
    COEF.smoker * (input.smoker ? 1 : 0); // TODO: การเข้ารหัส 0/1 ตามที่ผู้เชี่ยวชาญยืนยัน
  // TODO: เครื่องหมายของ z ตามสมการ (1 / (1 + e^-z) หรือ 1 / (1 + e^z))
  return 1 / (1 + Math.exp(-z));
}

export function isHighRisk(p: number): boolean {
  return p >= CUTOFF;
}
