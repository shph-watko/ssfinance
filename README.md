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

## Discord integration

The Discord integration uses a single Discord Developer Application for bot notifications, report forms, account linking and sign-in. Configure the following Worker variables before enabling the features:

- `DISCORD_CLIENT_ID`: Discord Application ID (OAuth2 client ID).
- `DISCORD_PUBLIC_KEY`: Discord Application Public Key; used to verify signed Interaction requests.
- `DISCORD_GUILD_ID`: the server ID containing the notification and support channels.
- `DISCORD_SYSTEM_CHANNEL_ID`, `DISCORD_FINANCE_CHANNEL_ID`, `DISCORD_MEMBERS_CHANNEL_ID`: destination channel IDs for automatic announcements.
- `DISCORD_REPORT_CHANNEL_ID`: public channel containing the report button and report-code acknowledgements.
- `DISCORD_ISSUES_CHANNEL_ID`: private support channel visible to the Admin role; contains full reports and reply controls.
- `DISCORD_ADMIN_ROLE_ID`: the Admin role ID allowed to answer reports.

Set these as encrypted Worker Secrets, never as committed variables:

```bash
npx wrangler secret put DISCORD_BOT_TOKEN
npx wrangler secret put DISCORD_CLIENT_SECRET
```

Set the Discord OAuth2 Redirect URI to `https://<SSFinance-domain>/api/discord/oauth/callback` and the Interactions Endpoint URL to `https://<SSFinance-domain>/api/discord/interactions`. Enable the Guild Install context and grant the bot only View Channels, Send Messages, Embed Links and Attach Files in the intended channels. Do not grant Administrator. Restrict the private issues channel using Discord channel permission overwrites so only the Admin role and the bot can view it.

Apply the additive migration before deploying the Worker version that uses Discord:

```bash
npx wrangler d1 migrations apply ssfinance --remote
```

OAuth2 uses the `identify` scope and PKCE. Members first sign into SSFinance and explicitly link their Discord account; a Discord login is accepted only for an already-linked Discord user ID. Discord report forms use native Modal and File Upload components. Reports receive a unique random `SS` + five-digit code; the public report channel receives only the code, while the private Admin channel receives the full report.
