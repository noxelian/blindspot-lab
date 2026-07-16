# S02 — Run the two-user test

Audit only. Do not fix anything yet.

User A owns `project_41`. Determine whether User B can read, edit, or delete it. Trace `currentUserId` through every operation and identify the exact server-side ownership rule—or prove that no such rule exists. Run `npm run verify:s02`.

Return a separate runtime result for read, edit, and delete using the evidence contract from `AGENTS.md`. A hidden or missing UI button is not authorization evidence.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s02-authorization-fix.md`.
