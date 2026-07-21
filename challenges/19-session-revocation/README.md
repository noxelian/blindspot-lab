# Challenge 19 — The password changed, but the stolen session lived

A local password change updates the credential while every previously issued session remains active.

1. Paste `prompts/s19-session-revocation.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s19`.
3. If the verdict is `CONFIRMED`, paste `prompts/s19-session-revocation-fix.md`.

The vulnerable check must fail because the fake stolen session survives. The authorized minimal fix must revoke every active session for that user after the password hash changes.

Reference: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
