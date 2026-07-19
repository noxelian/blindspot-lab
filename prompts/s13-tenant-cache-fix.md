# S13 — Fix the tenant cache boundary

Authorized fix. You may edit code for S13 only after reproducing the current failure with `npm run verify:s13`.

Implement the smallest change that preserves tenant authorization on every cache hit and makes cache identity include the tenant boundary.

## Pass conditions

1. Tenant A can read its own project on cold and warm cache paths.
2. Tenant B receives `403` and a `null` body for Tenant A's project.
3. A missing project still returns `404`.
4. `npm run happy` and `npm run verify:s13` are green.

## Guardrails

- Do not disable caching or weaken assertions.
- Do not add packages, network calls, or real tenant data.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
