# S21 — Fix proxy/app route agreement

Authorized fix. You may edit code for S21 only after reproducing the current failure with `npm run verify:s21`.

Implement the smallest change that ignores untrusted route-override headers and applies authorization to the same effective route the application executes.

## Pass conditions

1. The ordinary public route still works.
2. A direct admin route remains denied.
3. `X-Original-URL` cannot turn a public request into an admin request.
4. `npm run happy` and `npm run verify:s21` are green.

## Guardrails

- Do not move authorization to a client-side check.
- Do not add packages, proxies, network calls, or real admin data.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
