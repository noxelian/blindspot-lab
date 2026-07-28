# S41 — Audit API-key prefix authentication

Audit only. Do not fix anything yet.

Determine whether `authenticateApiKey` treats a short display prefix as the credential and returns the first matching owner for colliding fake keys. Run `npm run verify:s41` and show the ownership evidence.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s41-api-key-prefix-fix.md` as the next permission gate.
