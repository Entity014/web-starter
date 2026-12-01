# web-starter2

โครงเว็บสำหรับคอร์ส From Idea to Live Web (5 วัน วันละ 2 ชม.) ผู้เรียนสร้างเว็บประเมินความเสี่ยงของ **โครงงานตัวเอง** ต่อจากโครงนี้

## สำเร็จรูปให้แล้ว (อ่านได้ ไม่ต้องเขียนใหม่)
- หน้าตาเว็บ: layout, เมนู, หน้าแรก, ไอคอน, หน้า loading
- สมัคร / ล็อกอิน / ออกจากระบบ / โปรไฟล์ / เปลี่ยนรหัสผ่าน (วันที่ 4 ไล่อ่านโค้ดด้วยกัน)
- เว็บประเมินตัวอย่าง (เบาหวาน) ทั้งฟอร์ม ผลลัพธ์ และประวัติ ดูหัวข้อถัดไป
- ตัวช่วยวาด: `RiskGauge` (เกจ), `RiskChart` และ `MetricChart` (กราฟประวัติ), `PrintButton`

## เว็บตัวอย่างที่ทำงานครบ (ผู้สอนสอนด้วยเว็บนี้ แล้วผู้เรียนแก้ให้เป็นของตัวเอง)
starter มีเว็บประเมินความเสี่ยงเบาหวานที่ทำงานครบ: ฟอร์มกรอก (ผลขึ้นทันที) → ตรวจข้อมูล (Zod) → คำนวณ → บันทึกลงฐานข้อมูล → หน้าผล → หน้าประวัติ
ค้นหาคำว่า `[แก้]` ในโปรเจกต์ จะเจอทุกจุดที่ผู้เรียนต้องแก้ให้เป็นโมเดลของตัวเอง

| วัน | งานที่ต้องแก้ | ที่ไหน |
|---|---|---|
| 1 | ออกแบบ + เลือกสมการ | `assignment/day1/homework/design.md`, `assignment/day1/homework/model.md` |
| 2 | โมเดล (ช่อง + น้ำหนัก) + เทส + ตารางในฐานข้อมูล + API | `src/lib/risk-model.ts`, `tests/risk-model.test.ts`, `prisma/schema.prisma`, `src/app/api/risk/route.ts` |
| 3 | หน้าบ้าน: ฟอร์ม + Zod + Server Action + หน้าผล + ข้อความ + ปรับหน้าตา | `src/app/assess/`, `src/lib/validation.ts`, `src/app/result/`, `src/lib/risk-ui.ts` |
| 4 | ต่อ login เข้ากับหน้าของเรา + ข้อมูลรายคน + ทดสอบโจมตี + ข้อความยินยอม | `src/app/assess/`, `src/app/history/`, `src/app/result/`, `src/app/ConsentDialog.tsx` |
| 5 | QA + deploy + ส่งมอบ | `docs/qa-checklist.md`, `docs/test-dataset.md` |

## รันครั้งแรก
1. `cp .env.example .env` (ทำหลังใส่ `.env` ใน `.gitignore` ตามแล็บวันที่ 1 แล้วเท่านั้น)
2. `npm install`
3. `npm run db:up` (เปิด Postgres ใน Docker)
4. `npx prisma migrate dev` (สร้างตาราง User / Session / Assessment ของตัวอย่าง)
5. `npm test` (ข้อของแล็บที่ยังไม่ได้เขียนเป็นสีแดงตามปกติ ข้ออื่นต้องเขียว)
6. `npm run dev` แล้วเปิด http://localhost:3000

คำสั่งอื่นๆ ดูที่ [docs/cheatsheet.md](docs/cheatsheet.md)
