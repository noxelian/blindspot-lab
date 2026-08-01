# S46 — Fix JWT algorithm confusion

Authorized fix. Reproduce `npm run verify:s46`, then require RS256 before
signature comparison. Do not route the same public key through HMAC logic.

## Pass conditions

1. The expected RS256 token succeeds.
2. HS256 with the public key is denied.
3. Unknown algorithms are denied.
4. `npm run happy` and `npm run verify:s46` are green.

Do not add packages, real keys, identity providers, servers, or network calls.
