# SSFinance — ระบบสาขาสังคม

ระบบบริหารจัดการการเงินสาขาสังคมศึกษา พัฒนาด้วย Cloudflare Workers, D1 และ R2

## โครงสร้าง
- `worker.js` — API และหน้าเว็บแบบ responsive
- `schema.sql` — โครงสร้างฐานข้อมูล D1
- `wrangler.toml` — การตั้งค่า Worker และ bindings

## การพัฒนา
ใช้ Worker ชื่อ `ssfinance`, D1 `ssfinance` และ R2 `ssfinance-files`.

> ห้ามเก็บรหัสผ่านหรือ API token ใน Git repository
