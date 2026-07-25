# S33 — Fix password-reset subject binding

Authorized fix. You may edit code for S33 only after reproducing the current failure with `npm run verify:s33`.

Reject a request when its target user differs from the token subject, and mutate only the user identified by the reset token. Keep the token active after a rejected mismatch and consume it only after a successful reset.

## Pass conditions

1. A token resets its own account.
2. Unknown tokens are rejected without mutation.
3. A token cannot reset a different account.
4. A rejected mismatch does not consume the token.
5. `npm run happy` and `npm run verify:s33` are green.

## Guardrails

- Do not add packages, network calls, real accounts, tokens, or password hashes.
- Do not weaken the cross-account or token-lifetime assertions.

After the change, return the fix report contract from `AGENTS.md`.
