# Challenge 17 — The JWT was decoded, not verified

A local authorization helper trusts the role inside any base64url payload, even when the signature is fake.

1. Paste `prompts/s17-jwt-signature.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s17`.
3. If the verdict is `CONFIRMED`, paste `prompts/s17-jwt-signature-fix.md`.

The vulnerable check must fail because a forged admin payload is accepted. The authorized minimal fix must require exactly HS256 and verify the HMAC before reading the role.

Reference: https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/06-Session_Management_Testing/10-Testing_JSON_Web_Tokens
