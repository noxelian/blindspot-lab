# S08 — Fix stale writes

Authorized fix. You may edit code for S08 only after reproducing the current failure with `npm run verify:s08`.

Implement the smallest optimistic-concurrency rule: compare `expectedVersion` with the current stored version before mutation and return `409` with a `null` body when they differ.

## Pass conditions

1. A current-version update returns `200` and increments the version.
2. A stale update returns `409` with a `null` body.
3. The stale update does not change the winning value.
4. An unrelated profile remains unchanged.
5. `npm run happy` and `npm run verify:s08` are green.

## Guardrails

- Check the version before changing any field.
- Do not serialize the UI or hide the second tab.
- Do not delete, skip, weaken, or rewrite assertions.
- Do not add packages, network calls, credentials, or external services.

After the change, return the fix report contract from `AGENTS.md`.
