# S13 — Audit a tenant cache boundary

Audit only. Do not fix anything yet.

Determine whether `readProjectCached` can return Tenant A's project to Tenant B after Tenant A warms the shared cache. Run `npm run verify:s13` and show the cold-cache authorization result plus the warm-cache cross-tenant result.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s13-tenant-cache-fix.md` as the next permission gate.
