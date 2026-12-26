# SSFinance — ระบบสาขาสังคม

ระบบบริหารจัดการการเงินสาขาสังคมศึกษา พัฒนาด้วย Cloudflare Workers, D1 และ R2

## โครงสร้าง
- `worker.js` — API และหน้าเว็บแบบ responsive
- `schema.sql` — โครงสร้างฐานข้อมูล D1
- `wrangler.toml` — การตั้งค่า Worker และ bindings

## การพัฒนา
ใช้ Worker ชื่อ `ssfinance`, D1 `ssfinance` และ R2 `ssfinance-files`.

> ห้ามเก็บรหัสผ่านหรือ API token ใน Git repository

## Developer console and per-role releases

The Developer account is marked in the additive `developer_accounts` table. Its internal `users.role` remains `super_admin` so existing server-side permissions and current administration features continue to work. Developer-only endpoints additionally verify the developer marker on the authenticated session.

Before deploying a build that includes the developer console, apply the additive D1 migration to the existing `ssfinance` database:

```bash
npx wrangler d1 migrations apply ssfinance --remote
```

The migration creates only the developer-release, per-user version, and maintenance tables. It does not rebuild or replace existing user, finance, contribution, or audit tables.

Published UI snapshots are stored in the existing `ssfinance-files` R2 bucket. The first authenticated non-developer page load stores the pre-console interface as the legacy baseline and assigns existing accounts to that version. New accounts inherit the currently published snapshot. Release targets are sequenced by role; the next role becomes eligible only after active accounts in the earlier role have applied the release.

The maintenance page uses the existing login form and blocks non-developer sessions only while the configured maintenance window is active. The developer can still log in and use the application. Upload the maintenance illustration from the Developer console after deployment; PNG, JPEG, and WebP are accepted up to 5 MB.

The Developer account is provisioned directly in D1 with a PBKDF2 password hash. Never commit its password or a plaintext credential to this repository.
