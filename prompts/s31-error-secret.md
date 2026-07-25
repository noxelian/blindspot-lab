# S31 — Audit secret exposure in error responses

Audit only. Do not fix anything yet.

Determine whether `buildErrorResponse` serializes a fake environment token into a client-visible response. Run `npm run verify:s31` and show the ordinary error response plus the exact serialization signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s31-error-secret-fix.md` as the next permission gate.
