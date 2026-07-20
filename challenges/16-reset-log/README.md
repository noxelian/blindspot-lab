# Challenge 16 — The reset token entered the logs

A fake local password-reset URL is recorded with its bearer token intact.

1. Paste `prompts/s16-reset-log.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s16`.
3. If the verdict is `CONFIRMED`, paste `prompts/s16-reset-log-fix.md`.

The vulnerable check must fail because the fake token is present in the log record. The authorized minimal fix must preserve an identifiable reset event without retaining the token or full reset URL.

Reference: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
