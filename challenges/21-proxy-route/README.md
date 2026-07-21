# Challenge 21 — The proxy blocked one path and the app served another

A local front-end denies the raw `/admin` path, but the back-end later honors an untrusted `X-Original-URL` override.

1. Paste `prompts/s21-proxy-route.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s21`.
3. If the verdict is `CONFIRMED`, paste `prompts/s21-proxy-route-fix.md`.

The vulnerable check must fail because `/public` plus the override reaches the fake admin report. The authorized minimal fix must authorize the same canonical route the application executes and ignore untrusted override headers.

Reference: https://portswigger.net/web-security/access-control
