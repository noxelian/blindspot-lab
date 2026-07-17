# S07 — Audit test discovery

Audit only. Do not fix anything yet.

Determine whether a green local run can omit `tests/security/authorization.test.js` because the discovery rule only selects `.spec.js` files. Inspect `src/ci/discoverTestFiles.js` and run `npm run verify:s07`.

Return the evidence contract from `AGENTS.md`. Report the complete discovered file list and explain why a green smoke test is not proof that the security suite ran.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s07-test-discovery-fix.md`.
