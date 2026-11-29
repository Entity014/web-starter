# web-starter

โครงเว็บสำหรับคอร์ส From Idea to Live Web (5 วัน วันละ 2 ชม.) ผู้เรียนสร้างเว็บประเมินความเสี่ยงของ **โครงงานตัวเอง** ต่อจากโครงนี้

## สำเร็จรูปให้แล้ว (อ่านได้ ไม่ต้องเขียนใหม่)
- หน้าตาเว็บ: layout, เมนู, หน้าแรก, ไอคอน, หน้า loading
- สมัคร / ล็อกอิน / ออกจากระบบ / โปรไฟล์ / เปลี่ยนรหัสผ่าน (วันที่ 4 ไล่อ่านโค้ดด้วยกัน)
- ตัวช่วยวาด: `RiskGauge` (เกจ), `RiskChart` และ `MetricChart` (กราฟประวัติ), `PrintButton`

## ผู้เรียนต้องเขียนเอง (ค้นหา `TODO` ในโปรเจกต์)
| วัน | งาน | ที่ไหน |
|---|---|---|
| 1 | ออกแบบ + เลือกสมการ | `docs/design.md`, `docs/model.md` |
| 2 | สมการเป็นโค้ด + test, model ในฐานข้อมูล | `src/lib/`, `tests/`, `prisma/schema.prisma` |
| 3 | ฟอร์ม + ตรวจข้อมูลด้วย Zod + Server Action | `src/app/assess/` |
| 4 | หน้าผล + ประวัติ + กราฟ (เฉพาะข้อมูลของตัวเอง) | `src/app/result/[id]/`, `src/app/history/` |
| 5 | QA + deploy + ส่งมอบ | `docs/qa-checklist.md`, `docs/test-dataset.md` |

## รันครั้งแรก
1. `cp .env.example .env`
2. `npm install`
3. `npm run db:up` (เปิด Postgres ใน Docker)
4. `npx prisma migrate dev --name init` (สร้างตาราง User / Session)
5. `npm test` (ต้องผ่าน)
6. `npm run dev` แล้วเปิด http://localhost:3000

คำสั่งอื่นๆ ดูที่ [docs/cheatsheet.md](docs/cheatsheet.md)
