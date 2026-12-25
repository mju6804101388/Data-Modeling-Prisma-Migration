# Books API

ตัวอย่าง Books API ตามใบงาน Data Modeling และ Prisma Migration ใช้ NestJS, Zod, Prisma ORM และ MySQL ข้อมูลหนังสือถูกเก็บในฐานข้อมูลและคงอยู่หลังเริ่มเซิร์ฟเวอร์ใหม่

## สิ่งที่ต้องมี

- Node.js 24 ขึ้นไป และ npm
- MySQL ที่สร้างฐานข้อมูล `books_db` และบัญชีพัฒนา `books_dev` ไว้แล้ว

เตรียมฐานข้อมูลด้วยบัญชีผู้ดูแล MySQL โดยเปิด MySQL command line แล้วสั่งรันไฟล์ `setup-database.sql`:

```sql
SOURCE C:/Users/Dream/04-Data-Modeling-Prisma-Migration/setup-database.sql;
```

ไฟล์ SQL ตั้งรหัสตัวอย่าง `local_dev_pass` ไว้ เปลี่ยนรหัสในไฟล์ก่อนสั่งงาน แล้วคัดลอก `.env.example` เป็น `.env` โดยใส่รหัสเดียวกัน ห้ามเก็บ `.env` ใน Git

## ติดตั้งและเริ่มใช้งาน

```bash
npm install
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
npm run start:dev
```

API อยู่ที่ `http://localhost:3000/v1/books` ใช้คำขอใน `books.http` เพื่อแสดง ค้นหา เพิ่ม อ่าน แก้ไข และลบหนังสือ ส่วนโจทย์ข้อ 7.2–7.4 เพิ่ม API สำหรับอุปกรณ์ เมนู และการจองห้องไว้ใน `resources.http`

เมื่อต้องการสร้างตารางของโจทย์ข้อ 7 ให้สั่ง `npx prisma migrate deploy` แล้วเริ่มเซิร์ฟเวอร์ใหม่ ตารางอุปกรณ์ เมนู และการจองมีข้อมูลเดิมสิบรายการใน Migration แรก จากนั้น Migration ที่สองเพิ่มรหัส unique แบบรับ NULL ชั่วคราว เติมรหัสให้ข้อมูลเดิม แล้วจึงบังคับห้ามว่าง

## รายการตรวจข้อ 5.3

- `books.http` มีคำขอ list, category, search, create, read, patch, delete, ISBN ซ้ำ, 404 และข้อมูลผิดรูปแบบ
- เพิ่มหนังสือแล้วอ่านด้วย id ที่ได้ จากนั้นหยุดและเริ่มเซิร์ฟเวอร์ใหม่ แล้วอ่าน id เดิมอีกครั้ง ข้อมูลต้องยังอยู่ใน MySQL
- คำขอ category ต้องมี `meta.total` เท่ากับจำนวนรายการในหมวดที่เลือก
- คำขอสร้าง ISBN ซ้ำต้องได้ 409 และ `errors[0].field` เป็น `isbn`

## API จากข้อ 7.2–7.4

- `GET/POST/PATCH/DELETE /v1/equipments` และ `POST /v1/equipments/:id/borrow`; ยืมรายการที่ stock เป็นศูนย์ได้ 400
- `GET/POST/PATCH/DELETE /v1/menus`; sku ซ้ำได้ 409 และแก้ id ที่ไม่มีได้ 404
- `GET/POST/PATCH/DELETE /v1/bookings`; bookingCode ซ้ำได้ 409 และช่วงเวลาที่จบหลัง 20:00 ได้ 400
- ทุกกรณีค่า unique ซ้ำตอบ 409 พร้อมชื่อฟิลด์ใน `errors`

## Migration ระหว่างพัฒนา

เมื่อแก้ `prisma/schema.prisma` ให้สร้าง Migration ด้วยชื่อที่สื่อความหมาย แล้วสร้าง Prisma Client ใหม่:

```bash
npx prisma migrate dev --name describe_the_change
npx prisma generate
```

`prisma/migrations` มี Migration แรกสำหรับสร้างตารางหนังสือ และ Migration ที่สองสำหรับเพิ่ม `isbn` แบบ unique กับ `stock` ที่มีค่าเริ่มต้นเป็นศูนย์
