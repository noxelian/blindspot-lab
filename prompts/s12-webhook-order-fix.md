# S12 — Fix webhook verification order

Authorized fix. You may edit code for S12 only after reproducing the current failure with `npm run verify:s12`.

Move the existing local signature check ahead of all event processing and state changes.

## Pass conditions

1. A valid fixture signature returns `202`.
2. A valid event creates exactly one audit entry.
3. An invalid signature returns `401`.
4. An invalid event creates no audit entry.
5. Verification precedes processing in the executable path.
6. `npm run happy` and `npm run verify:s12` are green.

## Guardrails

- Keep the fake fixture signature; do not add real keys.
- Do not add crypto packages, network calls, or external services.
- Do not weaken assertions.

After the change, return the fix report contract from `AGENTS.md`.
