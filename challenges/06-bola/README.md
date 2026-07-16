# Lab 06 — 200 OK can still be an authorization leak

Two logged-in tenants share an invoice endpoint. Prove whether changing only the object ID exposes another tenant's data.

- Prompt: `../../prompts/s06-bola.md`
- Authorized fix: `../../prompts/s06-bola-fix.md`
- Proof: `npm run verify:s06`
- PASS: the owner receives `200`; the other tenant receives `403` with a `null` body.
- Comment result: `TESTED` or `ASSUMED`
