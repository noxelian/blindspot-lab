# S01 — Fix the retry path

Authorized fix. You may edit code for S01 only after reproducing the current failure with `npm run verify:s01`.

Implement the smallest server/data-layer change that makes order creation idempotent by `requestId`.

## Pass conditions

1. Two calls with the same `requestId` create exactly one order row.
2. Both calls return the same order ID.
3. Two different request IDs create two different order rows.
4. `npm run happy` remains green.
5. `npm run verify:s01` is green.

## Guardrails

- Do not delete, skip, weaken, or rewrite the tests to hide the duplicate.
- Do not solve this only by disabling a browser button; retries must be safe in `src/api/orders.js` or the data layer.
- Do not add packages, network calls, or external storage.
- Keep the public function understandable for a beginner.

After the change, return the fix report contract from `AGENTS.md`. Include the before-and-after order counts and returned order IDs.
