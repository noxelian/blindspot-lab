# S17 — Fix JWT signature verification

Authorized fix. You may edit code for S17 only after reproducing the current failure with `npm run verify:s17`.

Implement the smallest built-in-crypto HS256 verification step before reading any role claim.

## Pass conditions

1. A valid signed user token returns role `user`.
2. A valid signed admin token returns role `admin`.
3. A forged payload or signature returns `401` with a `null` role.
4. Only the expected `HS256` algorithm is accepted.
5. `npm run happy` and `npm run verify:s17` are green.

## Guardrails

- Do not weaken the forged-token assertion.
- Do not add packages, network calls, or production keys.
- Use only the clearly fake local test key.

After the change, return the fix report contract from `AGENTS.md`.
