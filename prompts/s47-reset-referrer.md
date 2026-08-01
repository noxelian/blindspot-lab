# S47 — Audit password-reset Referer leakage

Audit only. Do not fix anything yet.

Determine whether the fake third-party analytics request receives the reset
token through its Referer. Run `npm run verify:s47` and return the evidence
contract from `AGENTS.md`. If confirmed, name the matching fix prompt.
