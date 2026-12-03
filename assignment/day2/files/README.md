# ไฟล์วัน 2: คัดลอกเข้าโปรเจกต์ของเราทีละ step

โปรเจกต์ของเราเริ่มจาก `create-next-app` (ไฟล์ในโฟลเดอร์นี้วางตามพาธเดียวกับในโปรเจกต์ ใช้ `cp -r` หรือลากวางทับได้เลย) ทำทีละ step ตามลำดับ ทำเสร็จแล้ว `git commit` ก่อนไป step ถัดไป

## Step 0: สร้างโปรเจกต์ (ทำครั้งเดียว ถ้ายังไม่มี)
```bash
npx create-next-app@16.4.6 <name> --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --turbopack --no-react-compiler --yes
cd <name>
```
(ชื่อ `my-app` เปลี่ยนเป็นชื่อโครงงานได้) คำสั่งต่อไปนี้รันในโฟลเดอร์โปรเจกต์ของเรา ส่วน `<files>` คือพาธของโฟลเดอร์นี้ (`assignment/day2/files`) ในที่ที่ clone ไว้

## Step 1: โมเดลและเทส (`01-model`)
```bash
npm i -D vitest@^4.1.12
cp -r <files>/01-model/* .
npm pkg set scripts.test="vitest run"
npm test            # เห็นเขียว (เทสพื้นฐานที่ไม่ผูกกับตัวเลขของใคร)
```
ไฟล์เป็นโมเดล 12 ตัวแปร (`gender`, `age`, `bmi`, `sbp`, `dbp`, `fbs`, `cholesterol`, `triglycerides`, `hdl`, `ldl`, `smoking`, `alcohol`) ที่เว้นตัวเลขไว้: เติม `INTERCEPT`, `WEIGHT` ทุกตัว และจุดตัดใน `src/lib/risk-model.ts` จากสมการของเรา (ค้นหา `// TODO`) แล้วเขียนเทสในส่วน `// TODO` ของ `tests/risk-model.test.ts` ให้ครบ 5 เคสจากวัน 1 ค่าที่คาดต้องคิดมือ จน `npm test` เขียว ถ้าโมเดลของเรามีตัวแปรต่างจากนี้ ต้องแก้ชื่อช่องให้ตรงกันทั้ง `risk-model.ts`, `schema.prisma` และ `route.ts`

## Step 2: ฐานข้อมูล (`02-database`)
```bash
cp <files>/02-database/docker-compose.yml .
cp <files>/02-database/.env.example .env
docker compose up -d
```
`.env` ห้าม commit (create-next-app ใส่ใน `.gitignore` ให้แล้ว) ถ้า `docker compose up` ฟ้อง port ชน ให้เปลี่ยน `5432` เป็น `5433` ทั้งใน `docker-compose.yml` และ `DATABASE_URL` ใน `.env`

## Step 3: Prisma และตารางของเรา (`03-prisma`)
```bash
npm i prisma@6.19.3 @prisma/client@6.19.3
cp -r <files>/03-prisma/* .
```
เพิ่มคำสั่งลัดตาม `docs/cheatsheet.md` (ทำครั้งเดียว):
```bash
npm pkg set "scripts.db:up=docker compose up -d" "scripts.db:down=docker compose down" "scripts.db:migrate=prisma migrate dev" "scripts.db:studio=prisma studio"
```
แก้ `model Assessment` ใน `prisma/schema.prisma` ให้ตรงกับช่องของเรา (`[แก้]`) แล้ว
```bash
npx prisma migrate dev --name init
npx prisma studio      # เพิ่ม 1 แถวด้วยมือ
```

## Step 4: API ดูผลและบันทึก (`04-api`)
```bash
cp -r <files>/04-api/* .
```
แก้ `src/app/api/risk/route.ts` ให้ชื่อพารามิเตอร์และ `data: {...}` ตรงกับช่องของเรา แล้ว `npm run dev`
- เปิด `http://localhost:3000/test.html` (ไฟล์ `public/test.html` มากับ step นี้) แก้ชื่อช่องใน `FIELDS` ให้ตรงกับของเรา (`[แก้]`) แล้วกรอกค่า
- "คำนวณ (GET)": เห็น JSON ผลของสมการ
- "บันทึก (POST)": เก็บแถวลงฐานข้อมูล แล้วดูแถวใน `npx prisma studio`
- (วิธีเดิมก็ใช้ได้: เปิด `/api/risk?age=45&...` ตรงๆ หรือเรียก `fetch` จาก Console)

ตรวจทุก step: `npx tsc --noEmit` ไม่มี error และ `npm test` เขียว