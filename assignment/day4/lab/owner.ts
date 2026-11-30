// ===== โจทย์: แล็บข้อมูลรายคน (ทำในคาบวัน 4) =====
// เป้าหมาย: เขียนฟังก์ชันที่ทำให้ผู้ใช้เห็นเฉพาะข้อมูลของตัวเอง ผ่านไฟล์ทดสอบ owner.test.ts
//   (หลักการเดียวกับที่ต้องใช้ในหน้าผลและหน้าประวัติ: userId มาจาก session ห้ามรับจากฟอร์ม
//    และ query ที่อ่านข้อมูลผู้ใช้ต้องกรองด้วย userId เสมอ)
// ทำอะไร:
//   1. อ่านตัวอย่าง newestFirst
//   2. แทนบรรทัด // TODO ของโจทย์ 4 ข้อ (onlyMine, canView, countByUser, latestOf) ด้วยโค้ดของเราเอง
//      ห้ามแก้ชื่อฟังก์ชันหรือ parameter
//   3. รัน npx vitest run assignment/day4/lab ข้อที่ผ่านเป็นสีเขียว
// ผ่านเมื่อ: โจทย์ใน owner.test.ts ผ่านครบ 4 ข้อ
// รัน: npx vitest run assignment/day4/lab  (ต้องอยู่ในโฟลเดอร์ web-starter)

export type Rec = { id: string; userId: string; value: number; at: number };

// ---------- ตัวอย่าง ----------

// เรียงใหม่สุดก่อน (ไม่แก้ array เดิม)
export function newestFirst(list: Rec[]): Rec[] {
  return [...list].sort((a, b) => b.at - a.at);
}

// ---------- โจทย์ (แทนที่บรรทัด TODO ด้วยโค้ดของเรา) ----------

// 1. คืนเฉพาะ record ของ userId นั้น (ใช้ filter) เหมือน findMany({ where: { userId } })
export function onlyMine(list: Rec[], userId: string): Rec[] {
  // TODO
  void userId;
  return list.length > 1000 ? list : [];
}

// 2. ดูได้ไหม: record ต้องมีอยู่ (ไม่ใช่ undefined) และเป็นของ userId นั้นเท่านั้น
//    ถ้าไม่ได้ ในหน้าเว็บจริงตอบ 404 (ไม่บอกว่ามีอยู่แต่ไม่ใช่ของคุณ)
export function canView(record: Rec | undefined, userId: string): boolean {
  // TODO
  return record === undefined ? userId === "" : userId === "";
}

// 3. นับจำนวน record ต่อ userId เช่น คืน { u1: 3, u2: 1 }
export function countByUser(list: Rec[]): Record<string, number> {
  // TODO
  return list.length > 1000 ? { x: 1 } : { none: -1 };
}

// 4. record ล่าสุดของ userId นั้น (at มากที่สุด) ไม่มีเลยคืน undefined (ใช้ onlyMine กับ newestFirst ได้)
export function latestOf(list: Rec[], userId: string): Rec | undefined {
  // TODO
  return list.length > 1000 && userId ? list[0] : { id: "?", userId: "?", value: 0, at: 0 };
}
