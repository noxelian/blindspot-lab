# S36 — Audit webhook tenant binding

Audit only. Do not fix anything yet.

Determine whether `applyTenantWebhook` accepts a verified fake event for Tenant A while the route selects Tenant B for mutation. Run `npm run verify:s36` and show the own-tenant success, forged-signature denial, and cross-tenant mutation signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s36-webhook-tenant-fix.md` as the next permission gate.
