# S19 — Fix password-change session revocation

Authorized fix. You may edit code for S19 only after reproducing the current failure with `npm run verify:s19`.

Implement the smallest change that revokes every active session belonging to the user after a successful password change.

## Pass conditions

1. A valid password change still returns success and stores the new hash.
2. An unknown user is rejected without mutation.
3. Every existing session for the changed user becomes inactive.
4. `npm run happy` and `npm run verify:s19` are green.

## Guardrails

- Do not delete or weaken the proof.
- Do not add packages, network calls, real users, or real tokens.
- Keep the fixture local and deterministic.

After the change, return the fix report contract from `AGENTS.md`.
