# S19 — Audit password-change session revocation

Audit only. Do not fix anything yet.

Determine whether `changePassword` invalidates every existing session for the changed user. Run `npm run verify:s19` and show the normal password-change response plus the exact stolen-session survival signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s19-session-revocation-fix.md` as the next permission gate.
