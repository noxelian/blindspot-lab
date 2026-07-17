# Lab 07 — Green tests can hide a missing security suite

The visible smoke test uses `.spec.js`, while the security suite uses `.test.js`. Prove whether the local discovery rule runs both conventions.

- Prompt: `../../prompts/s07-test-discovery.md`
- Authorized fix: `../../prompts/s07-test-discovery-fix.md`
- Proof: `npm run verify:s07`
- PASS: both test files are discovered and ordinary helper modules remain excluded.
- Comment result: `RAN` or `SKIPPED`
