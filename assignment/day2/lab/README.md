# แล็บวัน 2 (ทำในคาบ ผู้สอนเดินดูจอทีละคน)

ทำตามลำดับ ผ่านข้อหนึ่งก่อนไปข้อถัดไป ต้องรันคำสั่งในโฟลเดอร์ `web-starter` เสมอ

## แล็บ 1: ย้ายสมการของเราเข้าโปรเจกต์ + เทสครบ (red → green) (30 นาที)
1. ย้าย `assignment/day1/homework/equation.ts` เข้า `src/lib/<ชื่อโมเดล>.ts` (ใช้ `git mv`) ใส่ type ของ input, `MODEL_VERSION` และเช็กว่า `calculateRisk` ยังตรงกับสมการใน `assignment/day1/homework/model.md`
2. ย้าย `assignment/day1/homework/equation.test.ts` เข้า `tests/<ชื่อโมเดล>.test.ts` แก้ import เป็น `@/lib/<ชื่อโมเดล>` และเปลี่ยน `it.todo` เป็นเคสที่คิดมือ
3. รัน `npm test` ให้เขียว
4. ทำสูตรผิดจงใจ (เช่น ลืมเครื่องหมายลบ) ให้เห็น**แดง** อ่านว่า expected กับ received ต่างกันอย่างไร แล้วแก้กลับให้เขียว

5. เขียนเทสให้ครบ 5 เคสจากตาราง test case ใน `assignment/day1/homework/design.md` ส่วน 3 (ปกติ, ตรงจุดตัดพอดี, ใต้ขอบนิดเดียว, ค่าสุดขอบของช่วง, เคสที่คิดมือจากวัน 1) ค่าที่คาดต้องมาจากการคิดมือ ไม่ใช่ผลจากโค้ด

**ผ่านเมื่อ:** `npm test` เขียวครบ 5 เคส และเคยเห็นแดงจากสูตรผิดจงใจ

## แล็บ 2: ดูผลของสมการในเบราว์เซอร์ (API) (8 นาที)
1. สร้างโฟลเดอร์ `src/app/api/risk` แล้วคัดลอก `route.example.ts` ในโฟลเดอร์นี้ไปเป็น `src/app/api/risk/route.ts`
2. เปลี่ยน `import` เป็นฟังก์ชันสมการของเราใน `src/lib/<ชื่อโมเดล>` และแก้ชื่อค่าใน `searchParams.get(...)` ให้ตรงกับ input ของโมเดล
3. `npm run dev` แล้วเปิด `http://localhost:3000/api/risk?weight=70&height=175` (เปลี่ยนชื่อและค่าตามโมเดลเรา) เห็น JSON ผลลัพธ์
4. แก้จุดตัดหรือสูตรในไฟล์โมเดล บันทึก แล้วรีเฟรชหน้า ผลต้องเปลี่ยนตาม

**ผ่านเมื่อ:** เห็น JSON ผลลัพธ์ของสมการเราในเบราว์เซอร์ และเห็นผลเปลี่ยนเมื่อแก้สูตร
route นี้ยังไม่ตรวจค่าและไม่ล็อกอิน เป็นของชั่วคราว วันที่ 3 จะแทนด้วยฟอร์ม + Zod + Server Action

## แล็บ 3: Docker + Prisma (24 นาที)
1. `cp .env.example .env` (ตรวจว่า `.env` อยู่ใน `.gitignore` แล้ว) แล้ว `npm run db:up`
2. เขียน `model Assessment` (ตั้งชื่อเองได้) ใน `prisma/schema.prisma` จากตารางข้อมูลใน `assignment/day1/homework/design.md` ส่วน 2: `id`, `userId String?` (ว่างได้ ยังไม่ใช้จนวันที่ 4) + `user User? @relation(..., onDelete: Cascade)`, ค่าที่ผู้ใช้กรอกทุกช่อง (แหล่ง = กรอก), ผลคำนวณ, ระดับความเสี่ยง, `modelVersion`, เวลา และเพิ่ม `assessments Assessment[]` ใน `User`
3. `npx prisma migrate dev --name add-assessment` แล้วเปิดไฟล์ `migration.sql` ดู
4. `npm run db:studio` เพิ่ม 1 แถวด้วยมือ

**ผ่านเมื่อ:** migrate ผ่านไม่มี error และเห็นแถวใน Studio

## แล็บ 4: บันทึกจากเบราว์เซอร์ แล้วดูในหน้า `/history` (18 นาที)
ต่อจากแล็บ 2 และ 3 (route มีแล้ว ตาราง `Assessment` migrate แล้ว) เพิ่ม `POST` ใน `src/app/api/risk/route.ts` ให้คำนวณแล้วบันทึกแถว (ยังไม่มี login จึงไม่ใส่ `userId`) (แก้ชื่อฟิลด์ให้ตรง `model` ของเรา และใส่ทุกฟิลด์ที่บังคับ):
```ts
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const age = Number(new URL(request.url).searchParams.get("age"));
  const probability = calculateRisk(age);
  const row = await prisma.assessment.create({
    data: { age, probability, modelVersion: MODEL_VERSION },
  });
  return Response.json({ id: row.id, probability });
}
```
แล้วคัดลอก `history.example.tsx` ในโฟลเดอร์นี้ไปทับ `src/app/history/page.tsx` ลบ `// TODO` แล้วตั้ง `CUTOFF` เป็นจุดตัดของโมเดลเรา (ถ้า model ไม่ได้ชื่อ `Assessment` หรือไม่มีฟิลด์ `probability` กับ `createdAt` ให้แก้ให้ตรง) ได้หน้าประวัติที่มีกราฟแนวโน้มพร้อมเส้นจุดตัดและรายการทั้งหมด
ทดสอบ: เปิด `http://localhost:3000` (ไม่ต้องล็อกอิน) แล้วเปิด DevTools (F12) แท็บ Console พิมพ์ `fetch("/api/risk?age=50", { method: "POST" })` กด Enter แล้วรีเฟรช `/history` เห็นแถวใหม่ ลองซ้ำหลายครั้ง และเปิด Prisma Studio ดูแถวเดียวกัน

ต่อยอด (5 นาที): ใน Prisma Studio แก้ค่า `probability` ของแถวหนึ่ง กด Save 1 change แล้วรีเฟรช `/history` กราฟต้องขยับตาม ลองลบแถวหนึ่งแล้วดูอีกครั้ง

**ผ่านเมื่อ:** หลังเรียก `fetch` แถวใหม่ขึ้นในหน้า `/history` และใน Studio และเห็นกราฟเปลี่ยนเมื่อแก้แถวใน Studio 
ตอนนี้ใครเปิดเว็บก็เห็นทุกแถวและสั่งบันทึกได้ (ยังไม่มี login) วันที่ 3 จะแทน route นี้ด้วยฟอร์ม + Zod + Server Action (หน้าประวัติเพิ่มตัวชี้วัดอื่น) และลบ `src/app/api/risk` ทิ้ง วันที่ 4 จะต่อ login และให้เห็นเฉพาะแถวของตัวเอง
