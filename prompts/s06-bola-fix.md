# S06 — Fix object-level authorization

Authorized fix. You may edit code for S06 only after reproducing the current failure with `npm run verify:s06`.

Implement the smallest API/data-layer ownership rule that compares the requested invoice's `tenantId` with `currentTenantId` before returning the body.

## Pass conditions

1. Tenant A receives `200` and its own invoice.
2. Tenant B receives `403` for Tenant A's invoice.
3. The denied response body is `null` and contains zero foreign data.
4. `npm run happy` remains green.
5. `npm run verify:s06` is green.

## Guardrails

- Do not hide the invoice only in the UI.
- Do not delete, skip, weaken, or rewrite the tests.
- Do not add packages, network calls, credentials, or external services.
- Enforce the rule in `src/api/invoices.js` or the data layer.

After the change, return the fix report contract from `AGENTS.md`.
