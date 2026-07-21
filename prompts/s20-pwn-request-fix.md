# S20 — Fix pull_request_target token exposure

Authorized fix. You may edit code for S20 only after reproducing the current failure with `npm run verify:s20`.

Implement the smallest change that keeps the trusted metadata-only triage action but never executes contributor-controlled pull-request code or exposes the repository token to it.

## Pass conditions

1. The trusted triage label is still applied.
2. Pull-request code is never executed.
3. The fake repository token never reaches untrusted code.
4. `npm run happy` and `npm run verify:s20` are green.

## Guardrails

- Do not downgrade token permissions as a substitute for removing untrusted execution.
- Do not add packages, network calls, or real workflow credentials.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
