# วิธี Deploy เว็บไซต์ขึ้น Render

## ขั้นตอนที่ 1: เตรียม Git Repository

1. เปิด Terminal/Command Prompt ในโฟลเดอร์โปรเจค
2. รันคำสั่งต่อไปนี้:

```bash
git init
git add .
git commit -m "Initial commit"
```

3. สร้าง Repository ใหม่บน GitHub:
   - ไปที่ https://github.com/new
   - ตั้งชื่อ Repository (เช่น "bakery-website")
   - คลิก "Create repository"

4. เชื่อมต่อกับ GitHub และ Push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/bakery-website.git
git branch -M main
git push -u origin main
```

## ขั้นตอนที่ 2: Deploy บน Render

1. ไปที่ https://render.com และสมัครสมาชิก (ฟรี)

2. คลิก "New +" และเลือก "Web Service"

3. เชื่อมต่อ GitHub Repository ของคุณ

4. ตั้งค่าดังนี้:
   - **Name**: bakery-website (หรือชื่อที่คุณต้องการ)
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

5. คลิก "Create Web Service"

6. รอสักครู่ Render จะ Deploy เว็บไซต์ให้อัตโนมัติ

7. เมื่อเสร็จแล้ว คุณจะได้ URL เช่น: `https://bakery-website.onrender.com`

## หมายเหตุ

- Free Plan ของ Render จะ Sleep หลังไม่มีการใช้งาน 15 นาที
- ครั้งแรกที่เข้าอาจช้านิดหน่อย (ประมาณ 30 วินาที)
- ทุกครั้งที่ Push ไปที่ GitHub, Render จะ Deploy ใหม่อัตโนมัติ

## ข้อมูล Admin

- Username: admin
- Password: admin123

## การอัพเดทเว็บไซต์

เมื่อต้องการแก้ไขเว็บไซต์:

```bash
git add .
git commit -m "อธิบายการแก้ไข"
git push
```

Render จะ Deploy ใหม่อัตโนมัติภายใน 2-3 นาที
