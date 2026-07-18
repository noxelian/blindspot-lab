# S11 — Fix the archive extraction boundary

Authorized fix. You may edit code for S11 only after reproducing the current failure with `npm run verify:s11`.

Implement the smallest containment rule that rejects absolute entry names and any resolved path outside the extraction root while preserving safe nested entries.

## Pass conditions

1. `images/cover.png` resolves inside the root.
2. `../escape.txt` is rejected.
3. Absolute entry paths are rejected.
4. The comparison is boundary-safe and does not accept a sibling with the same prefix.
5. No filesystem or network operation is introduced.
6. `npm run happy` and `npm run verify:s11` are green.

## Guardrails

- Resolve paths only; do not add archive parsing or extraction.
- Do not weaken assertions or add packages.

After the change, return the fix report contract from `AGENTS.md`.
