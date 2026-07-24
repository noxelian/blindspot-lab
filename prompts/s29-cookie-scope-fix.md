# S29 — Fix session-cookie scope

Authorized fix. You may edit code for S29 only after reproducing the current failure with `npm run verify:s29`.

Issue a host-only `__Host-session` cookie with `Secure`, `Path=/`, `HttpOnly`, and `SameSite=Lax`. Remove the `Domain` attribute.

## Pass conditions

1. The fake local session value remains attached.
2. Secure, HttpOnly, SameSite=Lax, and Path=/ remain present.
3. The cookie name begins with `__Host-`.
4. No sibling subdomain can share or plant the cookie.
5. `npm run happy` and `npm run verify:s29` are green.

## Guardrails

- Do not add packages, browsers, DNS, cookies, or network calls.
- Keep every host and identifier fake and local.
- Do not weaken the sibling-domain assertion.

After the change, return the fix report contract from `AGENTS.md`.
