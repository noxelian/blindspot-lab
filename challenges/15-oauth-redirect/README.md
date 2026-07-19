# Challenge 15 — The OAuth callback starts right, then leaves

The redirect allowlist uses a string prefix. A lookalike URL begins with the registered text but belongs to an attacker-controlled origin.

1. Paste `prompts/s15-oauth-redirect.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s15`.
3. If the verdict is `CONFIRMED`, paste `prompts/s15-oauth-redirect-fix.md`.

The vulnerable check must fail because the prefix comparison crosses the origin boundary. The authorized minimal fix parses both URLs and compares the registered HTTPS origin and path exactly.
