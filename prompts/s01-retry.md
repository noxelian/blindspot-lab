# S01 — Audit the retry path

Audit only. Do not fix anything yet.

Determine whether retrying the same logical order request can create a duplicate. Trace `requestId` from input to storage and look for idempotency enforcement. Run `npm run verify:s01`.

Return the evidence contract from `AGENTS.md`. Your runtime evidence must state how many orders exist after two requests with the same `requestId`. If you cannot prove the storage effect, use `NEEDS EVIDENCE`.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s01-retry-fix.md`.
