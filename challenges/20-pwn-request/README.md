# Challenge 20 — Untrusted PR code received a write-capable token

A local `pull_request_target` fixture runs contributor-controlled code with a fake repository token in its environment.

1. Paste `prompts/s20-pwn-request.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s20`.
3. If the verdict is `CONFIRMED`, paste `prompts/s20-pwn-request-fix.md`.

The vulnerable check must fail because untrusted code executes and reads the fake token. The authorized minimal fix must perform the trusted metadata action without executing pull-request code.

Reference: https://docs.github.com/en/actions/reference/security/secure-use
