# S36 — Fix webhook tenant binding

Authorized fix. You may edit code for S36 only after reproducing the current failure with `npm run verify:s36`.

Reject a request unless `routeTenantId` exactly equals the tenant bound into the verified event before loading or mutating a tenant.

## Pass conditions

1. A verified event updates its own tenant.
2. An invalid signature is denied without mutation.
3. A verified event cannot mutate another route tenant.
4. `npm run happy` and `npm run verify:s36` are green.

## Guardrails

- Do not add packages, servers, billing APIs, credentials, or network calls.
- Keep every tenant, event, plan, and signature fake and local.
- Do not weaken the cross-tenant assertion.

After the change, return the fix report contract from `AGENTS.md`.
