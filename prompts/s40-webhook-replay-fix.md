# S40 — Fix webhook replay window

Authorized fix. You may edit code for S40 only after reproducing the current failure with `npm run verify:s40`.

Before mutation, require the signed timestamp to be no more than 300 seconds old and not in the future, reject event IDs already in `seen`, then add the accepted ID to `seen` before writing the ledger.

## Pass conditions

1. A fresh valid event is processed once.
2. A stale event is denied without mutation.
3. A future-dated event is denied.
4. A repeated event ID is denied.
5. `npm run happy` and `npm run verify:s40` are green.

## Guardrails

- Do not add packages, servers, providers, secrets, clocks, or network calls.
- Keep every event and timestamp fake and local.
- Do not weaken the freshness or replay assertions.
