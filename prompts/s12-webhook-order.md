# S12 — Audit webhook verification order

Audit only. Do not fix anything yet.

Determine whether `handleWebhook` mutates the in-memory event list before rejecting an invalid fixture signature. Run `npm run verify:s12`. Do not introduce real secrets, cryptography, or network calls.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s12-webhook-order-fix.md` as the next permission gate.
