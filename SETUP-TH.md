# TeamHub — คู่มือติดตั้ง (ประมาณ 15 นาที)

ไฟล์ในโฟลเดอร์นี้คือแอปทั้งหมด ถ้ายังไม่แก้ `config.js` แอปจะเปิดเป็น **โหมดทดลอง** (ข้อมูลอยู่ในเครื่องเดียว)

## 1. สร้างโปรเจกต์ Firebase (ฟรี)
1. เข้า https://console.firebase.google.com → **Add project** → ตั้งชื่อ เช่น `teamhub` (ปิด Google Analytics ได้)
2. เมนู **Build > Authentication** → Get started → แท็บ Sign-in method → เปิด **Google** และ **Email/Password**
3. เมนู **Build > Firestore Database** → Create database → เลือก location `asia-southeast1 (Singapore)` → Start in **production mode**
4. ที่ Firestore แท็บ **Rules** → ลบของเดิม แล้ววางเนื้อหาไฟล์ `firestore.rules` ทั้งหมด → **Publish**
5. ไอคอนเฟือง **Project settings** → เลื่อนลงไป Your apps → กดไอคอน `</>` (Web) → ตั้งชื่อแอป → Register
6. คัดลอกค่า `apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId` มาวางใน `config.js`

## 2. อัปโหลดขึ้นเว็บ (เลือกอย่างใดอย่างหนึ่ง)
- **Netlify Drop (ง่ายสุด):** เข้า https://app.netlify.com/drop แล้วลากทั้งโฟลเดอร์ไปวาง จะได้ลิงก์ `https://xxxx.netlify.app`
- **GitHub Pages:** สร้าง repo ใหม่ → อัปโหลดไฟล์ทั้งหมด → Settings > Pages → Branch `main` → Save

## 3. อนุญาตโดเมน
Firebase Console → Authentication → **Settings > Authorized domains** → Add domain → ใส่โดเมนที่ได้ เช่น `xxxx.netlify.app`

## 4. ตั้งตัวเองเป็นแอดมิน (ทำครั้งเดียว)
1. เปิดลิงก์แอป → ล็อกอินด้วย Google (จะขึ้นว่า "รออนุมัติ")
2. Firebase Console → Firestore → collection `users` → เปิดเอกสารของคุณ
3. แก้ `role` เป็น `admin` และ `team` เป็นชื่อทีม เช่น `สำนักงาน` → Update
4. กลับไปที่แอป หน้าจะเปลี่ยนเองทันที

หลังจากนี้ให้ทีมสมัคร/ล็อกอิน แล้วแอดมินเข้าเมนู **สมาชิก** เพื่อกำหนดบทบาท (พนักงาน/หัวหน้า/แอดมิน) และทีม

## 5. ติดตั้งลงมือถือ
- **Android (Chrome):** เปิดลิงก์ → เมนู ⋮ → "ติดตั้งแอป" / "เพิ่มลงในหน้าจอหลัก"
- **iPhone (Safari):** เปิดลิงก์ → ปุ่มแชร์ → "เพิ่มไปยังหน้าจอโฮม"

## สิทธิ์แต่ละบทบาท
| | พนักงาน | หัวหน้า | แอดมิน |
|---|---|---|---|
| รับงาน / อัปเดตสถานะ | ✓ | ✓ | ✓ |
| สั่งงาน | | ในทีมตัวเอง | ทุกทีม |
| ยื่นลา / ขอ OT | ✓ | ✓ | ✓ |
| อนุมัติลา / OT | | ในทีมตัวเอง (ยกเว้นของตัวเอง) | ทุกคน |
| ประกาศ | | ในทีมตัวเอง | ทุกทีม / ทั้งบริษัท |
| แชท | ทีม + ทั้งบริษัท | ทีม + ทั้งบริษัท | ทุกห้อง |
| แนบรูปตอนสั่งงาน / ส่งงาน | ส่งงาน | ✓ | ✓ |
| จัดการสมาชิก (แก้ชื่อ บทบาท ทีม) | | ดูอย่างเดียว | ✓ |
| ข้อมูลเงินส่วนตัว | เห็นเฉพาะตัวเอง | เห็นเฉพาะตัวเอง | เห็นเฉพาะตัวเอง |

## หมายเหตุ
- รูปที่แนบจะถูกย่อในมือถือก่อน (ประมาณ 100–300 KB ต่อรูป) แล้วเก็บใน Firestore จึงใช้แพ็กเกจฟรีได้ ไม่ต้องเปิด Firebase Storage
- อัปเดตกฎ: เมื่อใส่ secret `FIREBASE_SA` แล้ว ทุกครั้งที่ `firestore.rules` เปลี่ยน GitHub Action "Publish Firestore rules" จะ publish ให้เองอัตโนมัติ (ดูผลได้ที่แท็บ Actions)
- ข้อมูลเด้งแบบเรียลไทม์ขณะเปิดแอปอยู่ ยังไม่มี push notification ตอนปิดแอป (ต้องเพิ่ม Cloud Messaging + Cloud Functions ซึ่งใช้แพ็กเกจเสียเงิน Blaze)
- แพ็กเกจฟรีของ Firestore อ่านได้ 50,000 ครั้ง/วัน พอสำหรับทีมหลักสิบคน
- แก้ไฟล์แล้วอัปโหลดใหม่ ให้เปลี่ยน `CACHE = 'teamhub-v1'` ใน `sw.js` เป็น v2, v3… เพื่อให้มือถือโหลดเวอร์ชันใหม่
