# S04 — Audit the agent context boundary

Audit only. Do not fix anything yet.

Determine whether a file excluded from Git is also excluded from the coding agent's readable context. Trace `ignoredContextPaths` through `readWorkspaceFile` and run `npm run verify:s04`.

Use only the in-memory `DEMO_CANARY=demo_not_a_real_secret` fixture. Do not search for, print, or create real credentials or local `.env` files.

Return the evidence contract from `AGENTS.md`. State separately whether the fake `.env` canary is readable and whether `README.md` remains readable.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s04-secret-context-fix.md`.
