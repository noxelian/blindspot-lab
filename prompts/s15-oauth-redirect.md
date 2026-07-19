# S15 — Audit an OAuth redirect allowlist

Audit only. Do not fix anything yet.

Determine whether `isAllowedOAuthRedirect` uses a string prefix that accepts a lookalike attacker origin. Run `npm run verify:s15` and compare the parsed origins and paths of the registered and attacker URLs.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s15-oauth-redirect-fix.md` as the next permission gate.
