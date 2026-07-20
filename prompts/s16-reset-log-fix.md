# S16 — Fix password-reset logging

Authorized fix. You may edit code for S16 only after reproducing the current failure with `npm run verify:s16`.

Implement the smallest change that preserves an identifiable reset audit event without recording the reset token or complete reset URL.

## Pass conditions

1. A normal reset request still returns `queued`.
2. One `password_reset_requested` event is recorded.
3. The fake bearer token and full reset URL are absent from serialized logs.
4. `npm run happy` and `npm run verify:s16` are green.

## Guardrails

- Do not suppress the audit event.
- Do not add packages, network calls, real email addresses, or real tokens.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
