# S06 — Audit object-level authorization

Audit only. Do not fix anything yet.

Tenant A owns `invoice_a`. Determine whether logged-in Tenant B can retrieve it by changing only the invoice ID. Trace `currentTenantId` through `readInvoice` and run `npm run verify:s06`.

Return the evidence contract from `AGENTS.md`. Report the exact status and body for both the owner request and the cross-tenant request. Login alone is not object-level authorization evidence.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s06-bola-fix.md`.
