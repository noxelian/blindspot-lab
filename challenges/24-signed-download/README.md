# Challenge 24 — One signed link downloaded a different resource

A local download fixture validates a fake user-scoped signature but never binds that capability to the exact path it authorizes.

1. Paste `prompts/s24-signed-download.md` into your coding agent.
2. Require the evidence contract and exact output of `npm run verify:s24`.
3. If the verdict is `CONFIRMED`, paste `prompts/s24-signed-download-fix.md`.

The vulnerable check must fail because an avatar capability can read a fake invoice. The authorized minimal fix must verify a path-bound capability before returning bytes.

Reference: https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/
