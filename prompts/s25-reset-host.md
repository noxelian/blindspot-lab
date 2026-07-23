# S25 — Audit password-reset link origin

Audit only. Do not fix anything yet.

Determine whether `buildPasswordResetEmail` lets a caller-controlled `X-Forwarded-Host` choose the origin of a password-reset link. Run `npm run verify:s25` and show the normal reset URL, preserved fake local token, and exact poisoned-origin signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s25-reset-host-fix.md` as the next permission gate.
