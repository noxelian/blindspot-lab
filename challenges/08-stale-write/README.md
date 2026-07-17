# Lab 08 — Two tabs can erase each other's data

Two tabs read profile version 1. Prove whether the second, stale update can overwrite the first successful update.

- Prompt: `../../prompts/s08-stale-write.md`
- Authorized fix: `../../prompts/s08-stale-write-fix.md`
- Proof: `npm run verify:s08`
- PASS: the current write succeeds; the stale write receives `409` and changes nothing.
- Comment result: `PROTECTED` or `OVERWRITTEN`
