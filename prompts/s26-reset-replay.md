# S26 — Audit password-reset token reuse

Audit only. Do not fix anything yet.

Determine whether `usePasswordResetToken` accepts the same successful reset token more than once. Run `npm run verify:s26` and show the valid first use, unknown-token denial, and exact replay signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s26-reset-replay-fix.md` as the next permission gate.
