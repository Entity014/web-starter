# ไฟล์วัน 4: login, ข้อมูลรายคน, ความปลอดภัย

ต่อจากวัน 3 ในโปรเจกต์เดิม วางไฟล์ตามพาธเดียวกับในโปรเจกต์ (`cp -r`) ทำทีละ step แล้ว commit `<files>` = `assignment/day4/files`

## Step 10: ตารางผู้ใช้ (`10-auth-db`)
เปิด `<files>/10-auth-db/schema-additions.prisma` คัดลอก `model User`, `Session`, `LoginAttempt` ไปต่อท้าย `prisma/schema.prisma` แล้วเพิ่ม 3 บรรทัดใน `model Assessment` ของเรา:
```prisma
  userId String?
  user   User?   @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@index([userId])
```
`userId` ว่างได้ (แถวเก่าของวัน 2-3 ยังอยู่ได้) แล้ว
```bash
npx prisma migrate dev --name add-auth
```

## Step 11: สมัคร / ล็อกอิน / ยินยอม (`11-auth`)
```bash
cp -r <files>/11-auth/* .
npm test
```
ไฟล์: `src/lib/{password,session,profile}.ts` (แฮชรหัส, cookie session), `auth-actions.ts`, `AuthCard`, `AuthField`, `CalendarPopover`, `login/`, `register/`, `ConsentDialog.tsx` อ่านพร้อมผู้สอน แล้วเติมข้อความยินยอม `[ระบุ...]` ใน `ConsentDialog.tsx` ให้เป็นของโครงงานเรา `tests/lab/` คือโจทย์ข้อมูลรายคน (แล็บ 1)

## Step 12: หน้าแรก เมนู โปรไฟล์ (`12-pages-nav`)
```bash
cp -r <files>/12-pages-nav/* .
```
ไฟล์นี้ **ทับ** `layout.tsx` และ `page.tsx` (ชื่อเว็บใน `layout.tsx` ให้ใส่ของเราอีกครั้ง) เพิ่มหน้าแรก `LandingPage.tsx`, เมนู, `profile/` (โปรไฟล์, เปลี่ยนรหัส, ลบบัญชี)

## Step 13: ผูกข้อมูลกับผู้ใช้ (แก้เอง 7 จุด)
นี่คือหัวใจของวัน 4 ผู้เรียนแก้เองในไฟล์ของตัวเอง:
1. `src/app/assess/page.tsx` และ `src/app/history/page.tsx`: ใส่ `const user = await requireUser();` ที่ต้นฟังก์ชัน (import จาก `@/lib/session`)
2. `src/app/assess/actions.ts`: ต้นฟังก์ชัน `const user = await requireUser();` และใส่ `userId: user.id` ใน `data` ของ `create` (ห้ามรับ `userId` จากฟอร์ม)
3. `src/app/history/page.tsx`: ใน `findMany` เพิ่ม `where: { userId: user.id }`
4. `src/app/result/[id]/page.tsx`: `const user = await requireUser();` แล้วเปลี่ยน `findUnique({ where: { id } })` เป็น `findFirst({ where: { id, userId: user.id } })` (ไม่เจอ → `notFound()` อยู่แล้ว)
5. `src/app/result/[id]/actions.ts` (ปุ่มลบจากวัน 3): ใส่ `const user = await requireUser();` แล้วเปลี่ยน `deleteMany({ where: { id } })` เป็น `deleteMany({ where: { id, userId: user.id } })` ถ้าไม่แก้ ใครก็ลบผลของคนอื่นได้ถ้ารู้ id
6. `src/app/result/[id]/edit/page.tsx` (หน้าแก้ไขจากวัน 3): ใส่ `const user = await requireUser();` แล้วเปลี่ยน `findUnique({ where: { id } })` เป็น `findFirst({ where: { id, userId: user.id } })`
7. `src/app/assess/actions.ts` ส่วนแก้ไขผลเดิม: เปลี่ยน `updateMany({ where: { id: editId }, data })` เป็น `updateMany({ where: { id: editId, userId: user.id }, data })` ถ้าไม่แก้ ใครก็แก้ผลของคนอื่นได้ถ้ารู้ id

ตรวจ: `npx tsc --noEmit`, `npm test`, `npm run build`; ไม่ล็อกอินเปิด `/assess` `/history` ต้องไปหน้า login (หน้ามี `loading.tsx` จึงตอบ 200 แล้วเปลี่ยนหน้า ดูด้วยเบราว์เซอร์ ไม่ใช่ `curl`)
