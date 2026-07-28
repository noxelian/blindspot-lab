# S42 — Fix refresh-token reuse

Authorized fix. You may edit code for S42 only after reproducing the current failure with `npm run verify:s42`.

Before issuing a child, reject a revoked family, require an existing unused parent, and mark that parent used. If a known used token is presented, revoke the family before returning denial.

## Pass conditions

1. An unused token rotates once.
2. The parent is consumed before the child is issued.
3. Reusing a consumed parent is denied.
4. Detected reuse revokes the family and denies its child.
5. `npm run happy` and `npm run verify:s42` are green.

## Guardrails

- Do not add packages, identity providers, cookies, credentials, storage, or network calls.
- Keep every token and family fake and local.
- Do not weaken the reuse or family-revocation assertions.
