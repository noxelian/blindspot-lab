# Challenge 18 — The client chose its rate-limit identity

A direct request can rotate `X-Forwarded-For` and receive a new rate-limit key each time.

1. Paste `prompts/s18-rate-limit-header.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s18`.
3. If the verdict is `CONFIRMED`, paste `prompts/s18-rate-limit-header-fix.md`.

The vulnerable check must fail because a client-controlled header overrides the socket address. The authorized minimal fix must trust forwarded identity only when a verified proxy adapter supplies it.

Reference: https://expressjs.com/en/guide/behind-proxies.html
