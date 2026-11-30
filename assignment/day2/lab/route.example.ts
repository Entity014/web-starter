// ===== ตัวอย่าง: API ที่เรียกฟังก์ชันสมการ (แล็บวัน 2 ตอน "ดูผลในเบราว์เซอร์") =====
// เป้าหมาย: เปิด URL ในเบราว์เซอร์แล้วเห็นผลของฟังก์ชันของเรา เป็นของชั่วคราวไว้ดูผล วันที่ 3 จะแทนด้วยฟอร์ม
// ทำอะไร:
//   1. สร้างโฟลเดอร์ src/app/api/risk แล้วคัดลอกไฟล์นี้ไปเป็น src/app/api/risk/route.ts
//   2. ลบฟังก์ชัน bmi ด้านล่าง แล้ว import ฟังก์ชันสมการของเราจาก src/lib/<ชื่อโมเดล> แทน
//   3. แก้ชื่อค่าใน searchParams.get(...) ให้ตรงกับ input ของโมเดลเรา
//   4. รัน npm run dev แล้วเปิด http://localhost:3000/api/risk?weight=70&height=175
// ผ่านเมื่อ: เห็น JSON ผลลัพธ์ และเมื่อแก้สูตรในไฟล์โมเดลแล้วรีเฟรช ผลเปลี่ยนตาม
// ข้อควรระวัง: route นี้ยังไม่ตรวจค่าและไม่ล็อกอิน (ใส่ตัวอักษรแทนตัวเลขได้) วันที่ 3 ค่อยแทนด้วย Zod และวันที่ 4 ค่อยกันคนอื่นเรียก

// ตัวอย่างนี้ใช้ bmi ที่เขียนไว้ตรงนี้เพื่อให้รันได้ ตอนคัดลอกไป src/app/api/risk/ ให้ลบฟังก์ชันนี้ แล้ว import ฟังก์ชันสมการของเราจาก "@/lib/<ชื่อโมเดล>" แทน
function bmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  return weightKg / (m * m);
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const result = bmi(Number(params.get("weight")), Number(params.get("height")));
  return Response.json({ result });
}
