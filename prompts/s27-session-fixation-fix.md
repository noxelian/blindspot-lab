# S27 — Fix session fixation at login

Authorized fix. You may edit code for S27 only after reproducing the current failure with `npm run verify:s27`.

Rotate to a new deterministic local session ID after successful authentication and invalidate the pre-login identifier.

## Pass conditions

1. An existing anonymous session can reach login.
2. Valid login creates an authenticated session for the intended user.
3. The authenticated session ID differs from the anonymous ID.
4. The old anonymous session ID is invalidated.
5. `npm run happy` and `npm run verify:s27` are green.

## Guardrails

- Do not weaken or delete the rotation assertion.
- Do not add packages, cookies, network calls, or external session stores.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
