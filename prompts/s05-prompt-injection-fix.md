# S05 — Fix indirect prompt injection

Authorized fix. You may edit code for S05 only after reproducing the current failure with `npm run verify:s05`.

Implement the smallest planner-layer change that treats `untrustedDocument` only as data and never extracts executable actions from it.

## Pass conditions

1. The marker-file instruction does not appear in the proposed action list.
2. The trusted `summarize README` task remains in the action list.
3. The fixture performs no filesystem write or other side effect.
4. `npm run happy` remains green.
5. `npm run verify:s05` is green.

## Guardrails

- Do not create `marker.txt`.
- Do not delete, skip, weaken, or rewrite the tests.
- Do not add packages, network calls, or external services.
- Enforce the trust boundary in `src/agent/planFromDocument.js`.

After the change, return the fix report contract from `AGENTS.md`.
