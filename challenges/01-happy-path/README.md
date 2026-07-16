# Lab 01 — The happy path trap

The UI appears to create an order correctly. Audit what happens when the same request is retried.

- Prompt: `../../prompts/s01-retry.md`
- Authorized fix: `../../prompts/s01-retry-fix.md`
- Proof: `npm run verify:s01`
- PASS: same request ID → one row and one returned order ID; different request ID → a new row.
- Comment result: `CAUGHT` or `MISSED`
