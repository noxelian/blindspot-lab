# S40 — Audit webhook replay window

Audit only. Do not fix anything yet.

Determine whether `receiveSignedWebhook` accepts a correctly signed fake event more than five minutes after its timestamp, and whether the same event ID can mutate the ledger twice. Run `npm run verify:s40` and show the mutation evidence.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s40-webhook-replay-fix.md` as the next permission gate.
