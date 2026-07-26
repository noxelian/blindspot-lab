# S34 — Audit token verification-key selection

Audit only. Do not fix anything yet.

Determine whether `verifyTokenKeySelection` accepts a fake token that supplies its own inline `jwk` when its `kid` is not in the trusted key map. Run `npm run verify:s34` and show the trusted-key success, unknown-key denial, and inline-key acceptance signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s34-jwt-key-selection-fix.md` as the next permission gate.
