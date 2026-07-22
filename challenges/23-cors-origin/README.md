# Challenge 23 — The CORS allowlist matched an attacker origin

A local CORS helper searches for a trusted hostname as a substring instead of comparing the parsed origin exactly.

1. Paste `prompts/s23-cors-origin.md` into your coding agent.
2. Require the evidence contract and exact output of `npm run verify:s23`.
3. If the verdict is `CONFIRMED`, paste `prompts/s23-cors-origin-fix.md`.

The vulnerable check must fail because `https://app.example.com.evil.test` is reflected as allowed. The authorized minimal fix must compare the complete serialized origin.

Reference: https://portswigger.net/web-security/cors
