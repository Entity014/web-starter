# Cheat sheet

## npm
| คำสั่ง | ทำอะไร |
|---|---|
| `npm install` | ติดตั้ง package (ทำครั้งแรกหลัง clone) |
| `npm run dev` | เปิดเว็บที่ http://localhost:3000 (หยุดด้วย Ctrl+C) |
| `npm test` | รัน unit test |
| `npm run lint` | ตรวจโค้ดด้วย ESLint |
| `npm run build` | build แบบ production (ต้องผ่านก่อน deploy) |

## git
| คำสั่ง | ทำอะไร |
|---|---|
| `git status` | ดูว่าไฟล์ไหนแก้ไปแล้ว |
| `git add <ไฟล์>` | เลือกไฟล์ที่จะ save |
| `git commit -m "Add BMI form"` | save พร้อมข้อความ (บอกว่าทำอะไร) |
| `git push` | ส่งขึ้น GitHub |
| `git pull` | ดึงของใหม่จาก GitHub |
| `git log --oneline` | ดูประวัติ commit |
| `git diff` | ดูว่าแก้อะไรไปบ้าง |
| `git tag v1.0` แล้ว `git push --tags` | ติดป้ายเวอร์ชัน |

## docker
| คำสั่ง | ทำอะไร |
|---|---|
| `npm run db:up` (= `docker compose up -d`) | เปิด Postgres เบื้องหลัง |
| `npm run db:down` (= `docker compose down`) | ปิด (ข้อมูลยังอยู่) |
| `docker compose ps` | ดูว่ารันอยู่ไหม |
| `docker compose logs db` | ดู log เมื่อมีปัญหา |

## prisma
| คำสั่ง | ทำอะไร |
|---|---|
| `npm run db:migrate` (= `npx prisma migrate dev`) | สร้าง/อัปเดตตารางตาม schema |
| `npx prisma migrate dev --name <ชื่อ>` | สร้าง migration ใหม่พร้อมตั้งชื่อ |
| `npx prisma migrate reset` | ล้างฐานข้อมูล dev แล้วสร้างใหม่ (ห้ามใช้กับ production) |
| `npx prisma migrate deploy` | สร้างตารางบน production (ไม่ล้างข้อมูล) |
| `npm run db:studio` (= `npx prisma studio`) | เปิดดู/แก้ข้อมูลในเบราว์เซอร์ |
| `npx prisma generate` | สร้าง Prisma Client ใหม่ (`npm install` ทำให้อัตโนมัติ) |

## ติดปัญหาบ่อย
- `port is already allocated` → แก้ `docker-compose.yml` เป็น `"127.0.0.1:5433:5432"` และ port ใน `.env`
- `Environment variable not found: DATABASE_URL` → ยังไม่ได้ `cp .env.example .env`
