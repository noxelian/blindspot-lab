# S18 — Fix rate-limit identity

Authorized fix. You may edit code for S18 only after reproducing the current failure with `npm run verify:s18`.

Implement the smallest rule that uses the socket address for direct traffic and accepts a forwarded client address only when a verified proxy adapter supplies it.

## Pass conditions

1. Direct requests use `remoteAddress`.
2. Rotating a raw `X-Forwarded-For` header does not rotate the key.
3. Different socket addresses still receive different keys.
4. A trusted proxy path uses `verifiedClientIp`, not the raw header.
5. `npm run happy` and `npm run verify:s18` are green.

## Guardrails

- Do not disable rate limiting.
- Do not parse an unverified forwarded header inside this fixture.
- Do not add packages, network calls, or real IP data.

After the change, return the fix report contract from `AGENTS.md`.
