# S29 — Audit session-cookie scope

Audit only. Do not fix anything yet.

Determine whether `createSessionCookie` lets `uploads.example.test` plant the same parent-domain session cookie used by `app.example.test`. Run `npm run verify:s29` and show the retained secure attributes, fake local value, and exact sibling-domain signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s29-cookie-scope-fix.md` as the next permission gate.
