# S23 — Audit CORS origin comparison

Audit only. Do not fix anything yet.

Determine whether `allowCorsOrigin` accepts an attacker origin that merely contains the trusted hostname. Run `npm run verify:s23` and show the exact allowed origin, an unrelated denial, and the lookalike-origin bypass signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s23-cors-origin-fix.md` as the next permission gate.
