# Security and first deployment

- The initial super-administrator account must be provisioned with a one-time secure setup process; never commit credentials.
- Set a unique password before opening the system to users.
- Use HTTPS only. Session cookies are HttpOnly, Secure and SameSite=Lax.
- Apply schema.sql to the D1 database before deploying the Worker.
- Configure Worker bindings DB and FILES to the D1 database and R2 bucket.
- Do not expose R2 objects publicly; serve files only after authorization checks.
- Review role permissions and audit coverage before enabling financial operations.
