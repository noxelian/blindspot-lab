# S23 — Fix CORS origin comparison

Authorized fix. You may edit code for S23 only after reproducing the current failure with `npm run verify:s23`.

Implement the smallest structural comparison that accepts only the exact registered HTTPS origin.

## Pass conditions

1. The exact application origin is allowed.
2. An unrelated origin is denied.
3. `https://app.example.com.evil.test` is denied.
4. `npm run happy` and `npm run verify:s23` are green.

## Guardrails

- Do not use substring, prefix, or suffix matching.
- Do not add packages, browsers, network calls, or wildcard origins.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
