# S16 — Audit password-reset logging

Audit only. Do not fix anything yet.

Determine whether `logPasswordReset` records the bearer token from a reset URL. Run `npm run verify:s16` and show the normal queued response plus the exact fake token leak signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s16-reset-log-fix.md` as the next permission gate.
