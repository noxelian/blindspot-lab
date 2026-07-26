# S34 — Fix token verification-key selection

Authorized fix. You may edit code for S34 only after reproducing the current failure with `npm run verify:s34`.

Select a key only from the server-owned `trustedKeys` map by exact `kid`. Ignore every inline token-header key.

## Pass conditions

1. A token signed by the configured local key remains accepted.
2. An unknown `kid` remains denied.
3. A token cannot supply its own verification key.
4. `npm run happy` and `npm run verify:s34` are green.

## Guardrails

- Do not add packages, real cryptography, keys, identity providers, or network calls.
- Keep every token, key, claim, and signature fake and local.
- Do not weaken the inline-key assertion.

After the change, return the fix report contract from `AGENTS.md`.
