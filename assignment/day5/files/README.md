# ไฟล์วัน 5: QA และ deploy

ต่อจากวัน 4 ในโปรเจกต์เดิม วางไฟล์ตามพาธเดียวกับในโปรเจกต์ `<files>` = `assignment/day5/files` ไฟล์เอกสาร QA (`docs/qa-checklist.md`, `docs/test-dataset.md`) อยู่ใน repo นี้แล้วที่โฟลเดอร์ `docs/` คัดลอกไปไว้ใน `docs/` ของโปรเจกต์เรา

## Step 14: ไฟล์ตั้งค่า Vercel (`01-vercel`)
```bash
cp <files>/01-vercel/vercel.json .
npm pkg set scripts.postinstall="prisma generate"
```
- `vercel.json` ตั้งภูมิภาคเซิร์ฟเวอร์ (`sin1` = สิงคโปร์ ใกล้ไทย)
- `postinstall` ให้ Vercel สร้าง Prisma Client ตอน build (ถ้าไม่ใส่ build จะฟ้องว่าไม่มี `PrismaClient`)

## Step 15: QA (แล็บ 1-3 ใน `lab/README.md`)
คัดลอก `docs/qa-checklist.md` และ `docs/test-dataset.md` จาก repo นี้ไปไว้ใน `docs/` ของโปรเจกต์ แล้วกรอกให้ครบ ตรวจ `npm run lint`, `npm test`, `npm run build` ให้ผ่านก่อน deploy

## Step 16: Neon + Vercel (แล็บ 4-6)
1. สร้างฐานข้อมูลบน Neon เอา connection string มาใส่เป็น `DATABASE_URL` ใน `.env.production` ของเครื่อง **ห้าม commit และห้ามพิมพ์ในแชตรวม** แล้วรัน `npx prisma migrate deploy` (ใช้ `deploy` ไม่ใช่ `dev` กับฐานข้อมูลจริง)
2. push โปรเจกต์ขึ้น GitHub แล้วสร้างโปรเจกต์บน Vercel จาก repo นั้น ตั้ง `DATABASE_URL` ใน Environment Variables
3. เปิดเว็บจริง สมัคร ล็อกอิน บันทึก ดูประวัติ และสองบัญชีต้องไม่เห็นข้อมูลของกัน
