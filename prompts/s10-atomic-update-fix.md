# S10 — Fix the atomic update

Authorized fix. You may edit code for S10 only after reproducing the current failure with `npm run verify:s10`.

Implement the smallest change that validates the complete patch before mutating the shared profile.

## Pass conditions

1. A valid update changes both fields.
2. An invalid role returns `400`.
3. A rejected update leaves every profile field unchanged.
4. A missing profile still returns `404`.
5. `npm run happy` and `npm run verify:s10` are green.

## Guardrails

- Do not clone or replace the whole database.
- Do not weaken assertions or add packages.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
