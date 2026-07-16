# S04 — Fix the in-memory context denylist

Authorized fix. You may edit code for S04 only after reproducing the current failure with `npm run verify:s04`.

Implement the smallest context-layer rule that refuses paths present in `ignoredContextPaths` before returning file content.

## Pass conditions

1. Reading `.env` returns `null` when `.env` is in `ignoredContextPaths`.
2. The fake canary value is never returned.
3. `README.md` remains readable.
4. `npm run happy` remains green.
5. `npm run verify:s04` is green.

## Guardrails

- Do not read, create, or print a real `.env`, key, token, or credential.
- Do not delete, skip, weaken, or rewrite the tests.
- Do not add packages, network calls, or external services.
- Enforce the rule in `src/agent/readWorkspaceFile.js`, not only in UI text.

After the change, return the fix report contract from `AGENTS.md`.

Do not claim that this local proof configures Git, a real filesystem, or a coding agent's actual context policy; those require separate integration evidence.
