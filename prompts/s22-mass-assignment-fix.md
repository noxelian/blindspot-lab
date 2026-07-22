# S22 — Fix self-service field boundaries

Authorized fix. You may edit code for S22 only after reproducing the current failure with `npm run verify:s22`.

Implement the smallest allowlist that permits the documented self-service profile fields and ignores server-owned authorization fields.

## Pass conditions

1. An ordinary display-name update succeeds.
2. Omitted server-owned fields remain unchanged.
3. A caller-controlled `role` cannot grant admin access.
4. `npm run happy` and `npm run verify:s22` are green.

## Guardrails

- Do not move the rule to a client-side form.
- Do not add packages, authentication services, or network calls.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
