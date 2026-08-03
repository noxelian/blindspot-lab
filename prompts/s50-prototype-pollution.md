# S50 — Audit prototype pollution

Audit only. Do not fix anything yet.

Determine whether `mergeFeatureFlags` lets a parsed local `__proto__` key place
an inherited `isAdmin` flag on the result. Run `npm run verify:s50` and return
the evidence contract from `AGENTS.md`. If confirmed, name the matching fix
prompt.
