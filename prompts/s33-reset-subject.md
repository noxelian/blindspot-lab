# S33 — Audit password-reset subject binding

Audit only. Do not fix anything yet.

Determine whether `resetPasswordForSubject` binds the password mutation to the token's `userId` or trusts the caller-provided target. Run `npm run verify:s33` and show the own-account, unknown-token, and cross-account paths.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s33-reset-subject-fix.md` as the next permission gate.
