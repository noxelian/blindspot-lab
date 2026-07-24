# S30 — Fix JWT audience validation

Authorized fix. You may edit code for S30 only after reproducing the current failure with `npm run verify:s30`.

Require the token's `aud` claim to equal the documented `expectedAudience` before returning any claims.

## Pass conditions

1. A valid token for `admin-api` remains accepted.
2. An invalid signature remains denied.
3. A valid token for `billing-api` is denied by `admin-api`.
4. `npm run happy` and `npm run verify:s30` are green.

## Guardrails

- Do not add packages, cryptography, keys, identity providers, or network calls.
- Keep every token and service fake and local.
- Do not weaken the audience assertion.

After the change, return the fix report contract from `AGENTS.md`.
