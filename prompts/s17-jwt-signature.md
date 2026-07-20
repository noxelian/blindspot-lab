# S17 — Audit JWT signature verification

Audit only. Do not fix anything yet.

Determine whether `readJwtRole` authenticates a JWT or merely decodes its payload. Run `npm run verify:s17` and show the valid signed-user result plus the forged-admin result.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s17-jwt-signature-fix.md` as the next permission gate.
