# S03 — Prove the write path

Audit only. Do not fix anything yet.

Determine where `saveDraft` actually stores data. Trace the value from the save call to browser state and database state. Run `npm run verify:s03`.

Return the evidence contract from `AGENTS.md`. Explicitly name the storage mechanism, whether a fresh browser session can read the draft, whether a durable database row exists, and whether separate user IDs produce separate storage keys. A success toast is not persistence evidence.

This fixture proves persistence and key separation. It does not model an authenticated actor choosing another user's key, so it cannot prove authorization; use S02 or S06 for that boundary.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s03-persistence-fix.md`.
