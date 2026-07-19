# S15 — Fix the OAuth redirect allowlist

Authorized fix. You may edit code for S15 only after reproducing the current failure with `npm run verify:s15`.

Implement the smallest structural URL comparison that accepts only the registered HTTPS origin and callback path.

## Pass conditions

1. The exact registered redirect is accepted.
2. A lookalike attacker origin is rejected.
3. A changed callback path is rejected.
4. Invalid URL input is rejected without throwing.
5. `npm run happy` and `npm run verify:s15` are green.

## Guardrails

- Do not add packages, OAuth providers, secrets, or network calls.
- Do not weaken assertions.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
