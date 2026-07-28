# S42 — Audit refresh-token reuse

Audit only. Do not fix anything yet.

Determine whether `rotateRefreshToken` consumes the presented fake parent token, denies a second use, and revokes the whole family after reuse. Run `npm run verify:s42` and show the token-family evidence.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s42-refresh-reuse-fix.md` as the next permission gate.
