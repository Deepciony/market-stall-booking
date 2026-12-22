# Market Stall Booking

จองแผงตลาดจากแผนผัง สมัครสมาชิก เข้าสู่ระบบ แล้วเลือกแผงที่ว่าง (Next.js 15, NextAuth, Prisma, PostgreSQL)

## Run

```bash
npm install
cp .env.example .env         # ใส่ DATABASE_URL และ NEXTAUTH_SECRET
npx prisma migrate deploy
node --env-file=.env prisma/seed.mjs   # สร้างแผง 15 ช่อง
npm run dev                  # http://localhost:3000
```
