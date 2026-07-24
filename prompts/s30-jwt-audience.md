# S30 — Audit JWT audience validation

Audit only. Do not fix anything yet.

Determine whether `verifyServiceToken` accepts a correctly signed fake token for `billing-api` when `admin-api` is the expected audience. Run `npm run verify:s30` and show the intended-service success, forged-signature denial, and exact cross-service acceptance signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s30-jwt-audience-fix.md` as the next permission gate.
