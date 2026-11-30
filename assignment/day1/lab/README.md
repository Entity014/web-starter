# แล็บวัน 1 (ทำในคาบ ผู้สอนอยู่ด้วย)

ทำตามลำดับ ผ่านข้อหนึ่งก่อนไปข้อถัดไป

## แล็บ 1: เครื่องมือ (Git และ GitHub)
1. บน GitHub กด **Use this template** จาก `web-starter` ตั้งชื่อ repo ภาษาอังกฤษตัวพิมพ์เล็ก (Private ก็ได้)
2. `git clone` repo ของตัวเองลงเครื่อง แล้วเปิดโฟลเดอร์นั้นใน VS Code (File → Open Folder เลือกโฟลเดอร์ของ repo ไม่ใช่โฟลเดอร์แม่)
3. เปิด Terminal ใน VS Code (Ctrl+`) แล้วรัน `npm install` รอจนเสร็จ (1-2 นาที ต้องมีอินเทอร์เน็ต) ทำครั้งเดียว ต้องไม่มีข้อความ error สีแดงตอนจบ
4. `git status` ดูสถานะ แก้ `README.md` 1 บรรทัด `git add` `git commit -m "..."` `git push`
5. กันไฟล์ลับไม่ให้ขึ้น GitHub (ใน `.gitignore` ตั้งใจไม่ใส่ `.env` ไว้ ให้เราใส่เอง):
   1. `cp .env.example .env` แล้ว `git status` จะเห็น `.env` ในรายการ untracked (ถ้า `add` + `commit` ตอนนี้ไฟล์จะขึ้น GitHub ห้ามทำ)
   2. เปิด `.gitignore` หาบรรทัด TODO ของ `.env` แล้วพิมพ์ `.env` เพิ่ม บันทึก
   3. `git status` อีกครั้ง `.env` ต้องหาย และ `git check-ignore -v .env` บอกบรรทัดที่กันไว้
   4. commit เฉพาะ `.gitignore` (`git add .gitignore`) แล้ว `push`
   5. ตรวจบน GitHub ว่ามี commit ใหม่ และไม่มี `.env`

**ผ่านเมื่อ:** มี repo ของตัวเองบน GitHub ที่มีอย่างน้อย 1 commit ของตัวเอง ไม่มี `.env` และอธิบายได้ว่าทำไมไฟล์ที่เพิ่มใน `.gitignore` ถึงไม่ขึ้น `git status`

## แล็บ 2: โค้ดพื้นฐาน (10 นาที หลังผู้สอนสอน 14 นาที ใช้โจทย์กลางที่ไม่เกี่ยวกับโครงงานของใคร)
เปิด `basics.ts` ในโฟลเดอร์นี้ ผู้สอนพาอ่านตัวอย่างบนจอ (function, if/else, for loop และ `basics.test.ts` มีตัวอย่างตัวดำเนินการกับ print) แล้วผู้เรียนเขียนโจทย์ 4 ข้อใน `basics.ts` แทนบรรทัด `// TODO`: `square`, `ageGroup`, `sumTo`, `countAbove` ไฟล์ `basics.test.ts` ไม่ต้องแก้ รัน `npm test` ข้อไหนผ่านเป็นสีเขียว

**วิธีรันเทส (ต้องอยู่ในโฟลเดอร์โปรเจกต์ใน Terminal):**
- `npx vitest run assignment/day1/lab` รันครั้งเดียว หรือ `npx vitest assignment/day1/lab` ให้รันซ้ำเองทุกครั้งที่บันทึกไฟล์
- ถ้าติดตั้ง extension **Vitest** ใน VS Code (ขึ้นให้ติดตั้งตอนเปิดโฟลเดอร์) กดปุ่มสามเหลี่ยมข้างแต่ละ `it(...)` ใน `basics.test.ts` ได้เลย
- ข้อไหนเป็นสีแดง อ่านบรรทัด expected (ค่าที่ควรได้) กับ received (ค่าที่ได้จริง)

**ผ่านเมื่อ:** โจทย์ใน `basics.test.ts` ผ่านครบทั้ง 4 ข้อ (ใครไม่ทันทำต่อเป็นการบ้านได้ แต่ต้องทำ `square` กับ `ageGroup` ให้ผ่านในคาบ)

`design.md` กับ test case ไม่ทำในคาบ เพราะต้องรู้สมการของตัวเองก่อน อยู่ในการบ้าน ([../homework/README.md](../homework/README.md))
