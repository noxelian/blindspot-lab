# S35 — Fix build-artifact secret boundary

Authorized fix. You may edit code for S35 only after reproducing the current failure with `npm run verify:s35`.

Keep normal `app/` output but exclude every path whose basename is `.env`.

## Pass conditions

1. Normal distribution and public files remain included.
2. Unrelated workspace notes remain excluded.
3. Environment files never enter the artifact.
4. `npm run happy` and `npm run verify:s35` are green.

## Guardrails

- Do not read the filesystem or process environment.
- Do not add packages, credentials, external storage, or network calls.
- Keep the token fake and do not weaken the environment-file assertion.

After the change, return the fix report contract from `AGENTS.md`.
