# S18 — Audit rate-limit identity

Audit only. Do not fix anything yet.

Determine whether `rateLimitKey` lets a direct client choose a new identity by rotating `X-Forwarded-For`. Run `npm run verify:s18` and show the stable socket-address path plus the spoofed-header path.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s18-rate-limit-header-fix.md` as the next permission gate.
