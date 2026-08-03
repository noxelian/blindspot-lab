# S49 — Audit GraphQL batch limits

Audit only. Do not fix anything yet.

Determine whether `runGraphqlBatch` can execute more operations than
`maxOperations` when they arrive in one HTTP request. Run `npm run verify:s49`
and return the evidence contract from `AGENTS.md`. If confirmed, name the
matching fix prompt.
