# ไฟล์วัน 3: คัดลอกเข้าโปรเจกต์ของเราทีละ step (หน้าบ้าน)

ต่อจากวัน 2 ในโปรเจกต์เดิม (ต้องมี `src/lib/risk-model.ts`, ตาราง `Assessment` ที่ migrate แล้ว และ Docker Postgres รันอยู่) วางไฟล์ตามพาธเดียวกับในโปรเจกต์ ใช้ `cp -r` ได้เลย ทำทีละ step แล้ว `git commit` ทุก step `<files>` คือพาธของโฟลเดอร์นี้ (`assignment/day3/files`)

## Step 5: ตรวจค่าด้วย Zod (`05-validation`)
```bash
npm i zod@^4.6.7
cp -r <files>/05-validation/* .
npm test
```
เติม `src/lib/validation.ts` ให้ครบทุกช่อง (ช่องที่เหลือเป็น `// TODO` เขียนตามแบบ `age` ใช้ช่วงและข้อความ error ภาษาไทยจาก `design.md` ส่วน 2) `npm test` จะแดงเพราะ `tests/validation.test.ts` ตรวจช่องที่ยังไม่เขียน เติมจนเขียว แล้วเพิ่มเทสของตัวเองอย่างน้อย 3 เคส ส่วน `tests/lab/` คือโจทย์ Zod กลาง (แล็บ 2) ไม่เกี่ยวกับโมเดลของเรา

## Step 6: ฐานหน้าตา (`06-ui-base`)
```bash
cp -r <files>/06-ui-base/* .
```
ไฟล์นี้ **ทับ** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css` และ `next.config.ts` ของ create-next-app (ทับได้) เพิ่ม `Icons.tsx`, `RiskGauge.tsx`, `risk-ui.ts` แก้ชื่อเว็บใน `layout.tsx` (`[แก้]`) และเขียนข้อความระดับ MODERATE และ HIGH ใน `src/lib/risk-ui.ts` (คำแนะนำ คำอธิบายผล และข้อความหน้าประวัติ ระดับ LOW เป็นตัวอย่างให้แล้ว ค้นหา `[แก้]`) เขียนเป็นภาษาของตัวเอง ห้ามฟันธงว่าเป็นโรค

## Step 7: ฟอร์มและ Server Action (`07-form`)
```bash
cp -r <files>/07-form/* .
```
แก้ `GROUPS`, `toInput`, `idleImpacts` ใน `AssessForm.tsx` และ `actions.ts` ให้เป็นช่องและ model ของเรา (`[แก้]`) ถ้า `npx tsc --noEmit` ฟ้อง ให้แก้ตามรายการ แล้วลบ `src/app/api/risk` (Server Action เข้ามาแทน) เปิด `/assess` ทดสอบกรอกผิด/ถูก

## Step 8: หน้าผล (`08-result`)
```bash
cp -r <files>/08-result/* .
```
แก้ส่วน "ค่าที่กรอก" และ `prisma.assessment` ใน `src/app/result/[id]/page.tsx` ให้ตรงกับช่องของเรา

## Step 9: หน้าประวัติ (`09-history`)
```bash
cp -r <files>/09-history/src .
```
แก้ `prisma.assessment` ถ้าเปลี่ยนชื่อ model

ตรวจทุก step: `npx tsc --noEmit`, `npm test`, `npm run build`

## แล็บ 6: ปุ่ม หน้าใหม่ และ component จากเว็บอื่น (ไม่มีไฟล์ให้คัดลอก)
ทำหลัง step 9 รายละเอียดใน `lab/README.md` แล็บ 6:
- **ปุ่มลิงก์:** `import Link from "next/link";` แล้ว `<Link href="/history" className="rounded-lg bg-teal-700 px-4 py-2 text-white">ดูประวัติ</Link>`
- **หน้าใหม่:** สร้าง `src/app/about/page.tsx` (`export default function AboutPage() { return <main className="p-6">...</main>; }`) เขียนอธิบายโมเดลของเรา แล้วเปิด `/about` และใส่ `<Link href="/about">` จากหน้าอื่น
- **component สำเร็จรูป:** เลือก card ปุ่ม หรือแบนเนอร์จาก hyperui.dev คัดลอก HTML มาวาง เปลี่ยน `class=` เป็น `className=` แล้วแก้ข้อความและสี (ข้ามส่วนที่ต้องใช้ JavaScript และลบรูปจากเว็บอื่น)
