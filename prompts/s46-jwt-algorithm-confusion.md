# S46 — Audit JWT algorithm confusion

Audit only. Do not fix anything yet.

Determine whether `verifyAlgorithmBoundToken` can accept an HS256 token signed
with the fake public verification key. Run `npm run verify:s46` and return the
evidence contract from `AGENTS.md`. If confirmed, name the matching fix prompt.
