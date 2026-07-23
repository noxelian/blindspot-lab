# S26 — Fix password-reset token reuse

Authorized fix. You may edit code for S26 only after reproducing the current failure with `npm run verify:s26`.

Invalidate a reset token immediately after its first successful use so every later attempt is denied.

## Pass conditions

1. A valid reset token changes the password once.
2. An unknown token is denied.
3. The successful token cannot be used a second time.
4. `npm run happy` and `npm run verify:s26` are green.

## Guardrails

- Do not weaken the replay assertion.
- Do not add packages, clocks, databases, or network calls.
- Keep every token and password hash clearly fake and local.

After the change, return the fix report contract from `AGENTS.md`.
