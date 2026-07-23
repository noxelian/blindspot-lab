# S25 — Fix password-reset link origin

Authorized fix. You may edit code for S25 only after reproducing the current failure with `npm run verify:s25`.

Build reset links from the documented trusted application origin. Do not trust `Host`, `X-Forwarded-Host`, or another request header.

## Pass conditions

1. A normal reset email uses `https://app.example.test`.
2. The fake local token and intended user remain attached to the email.
3. An untrusted proxy host cannot change the reset URL origin.
4. `npm run happy` and `npm run verify:s25` are green.

## Guardrails

- Do not add packages, DNS checks, network calls, or email services.
- Do not log or replace the fake local token.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
