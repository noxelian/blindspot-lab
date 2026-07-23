# S27 — Audit session rotation at login

Audit only. Do not fix anything yet.

Determine whether `loginWithSession` preserves an attacker-known anonymous session ID after authentication. Run `npm run verify:s27` and show the anonymous starting state, valid login, and exact unchanged-session signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s27-session-fixation-fix.md` as the next permission gate.
