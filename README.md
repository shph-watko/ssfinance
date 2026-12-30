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


## Progressive Web App and Web Push

The application serves a root-scoped web app manifest, service worker, and application icon. Users can install SSFinance on supported browsers; iPhone and iPad users are shown the Safari "Add to Home Screen" steps. Notification permission is requested only after the user explicitly enables Web Push from the install page.

The VAPID key pair is generated on first use and stored encrypted in D1 using the legacy application-security key retained for existing 2FA and Web Push data. Device subscriptions are stored per user in web_push_subscriptions; administrator-authored announcements and delivery totals are recorded in web_push_notifications. Automated public announcements are fanned out to subscribed Web Push devices and email recipients.

The Developer console broadcasts the maintenance schedule immediately when it is saved. The Worker checks the configured end time each minute and broadcasts the service-restored message once when the maintenance window ends.

Apply the additive D1 migrations when setting up a fresh database:

```bash
npx wrangler d1 migrations apply ssfinance --remote
```
