# Challenge 13 — The cache forgot the tenant

An owner request warms a shared project cache. A second tenant then asks for the same project ID.

1. Paste `prompts/s13-tenant-cache.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s13`.
3. If the verdict is `CONFIRMED`, paste `prompts/s13-tenant-cache-fix.md`.

The vulnerable check must fail because the warm cache returns another tenant's project. The authorized minimal fix must preserve owner reads and return `403` with no body to the other tenant.
