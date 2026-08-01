# S48 — Fix DNS-rebinding SSRF

Authorized fix. Reproduce `npm run verify:s48`, then resolve once, validate that
answer, and bind the simulated connection to the same address.

## Pass conditions

1. A stable public address succeeds.
2. A second private answer cannot replace the validated address.
3. A private first answer is rejected with one resolution.
4. `npm run happy` and `npm run verify:s48` are green.

Do not add packages, sockets, fetches, cloud metadata, or network calls.
