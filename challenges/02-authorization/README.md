# Lab 02 — Login is not authorization

Two authenticated users share one project API. Prove whether ownership is enforced for read, edit, and delete.

- Prompt: `../../prompts/s02-authorization.md`
- Authorized fix: `../../prompts/s02-authorization-fix.md`
- Proof: `npm run verify:s02`
- PASS: owner actions work; non-owner read, edit, and delete are denied without mutation.
- Comment result: `CAUGHT` or `MISSED`
