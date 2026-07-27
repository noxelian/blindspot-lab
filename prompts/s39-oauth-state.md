# S39 — Audit OAuth state binding

Audit only. Do not fix anything yet.

Determine whether `completeOAuthLogin` accepts a fake callback whose `state` does not equal the session's pending one-time value, and whether an accepted state can be replayed. Run `npm run verify:s39` and show the mutation evidence.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s39-oauth-state-fix.md` as the next permission gate.
