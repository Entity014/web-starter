# web-starter

ขั้นตอนรันครั้งแรก

1. `cp .env.example .env`
2. `npm install`
3. `npm run db:up` (เปิด Postgres ใน Docker)
4. `npm test` (ต้องผ่าน 1 test)
5. `npm run dev` แล้วเปิด http://localhost:3000

คำสั่งอื่นๆ ดูที่ [docs/cheatsheet.md](docs/cheatsheet.md)
