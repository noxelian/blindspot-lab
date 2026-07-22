# Challenge 22 — PATCH profile accepted `role: admin`

A local self-service profile update copies every caller-controlled field onto the shared profile, including the server-owned authorization role.

1. Paste `prompts/s22-mass-assignment.md` into your coding agent.
2. Require the evidence contract and exact output of `npm run verify:s22`.
3. If the verdict is `CONFIRMED`, paste `prompts/s22-mass-assignment-fix.md`.

The vulnerable check must fail because an ordinary user can set `role: admin`. The authorized minimal fix must allowlist self-service fields and preserve the role.

Reference: https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/
