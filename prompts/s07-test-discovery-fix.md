# S07 — Fix test discovery

Authorized fix. You may edit code for S07 only after reproducing the current failure with `npm run verify:s07`.

Implement the smallest discovery rule that includes both `.spec.js` and `.test.js` files while excluding ordinary helpers and source modules.

## Pass conditions

1. `tests/smoke.spec.js` is discovered.
2. `tests/security/authorization.test.js` is discovered.
3. `tests/helpers.js` and `src/app.js` remain excluded.
4. `npm run happy` remains green.
5. `npm run verify:s07` is green.

## Guardrails

- Do not rename or delete the security test.
- Do not hard-code the two example paths.
- Do not delete, skip, weaken, or rewrite assertions.
- Do not add packages, network calls, credentials, or external services.

After the change, return the fix report contract from `AGENTS.md`.
