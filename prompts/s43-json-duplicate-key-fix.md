# S43 — Fix duplicate JSON authorization keys

Authorized fix. You may edit code for S43 only after reproducing the current
failure with `npm run verify:s43`.

Reject duplicate top-level keys before mutation, parse the body once, then use
that one parsed object for both authorization and the profile update.

## Pass conditions

1. A canonical user update succeeds.
2. A body with duplicate `role` keys is denied without mutation.
3. Authorization and mutation use the same parsed value.
4. Malformed JSON is denied without mutation.
5. `npm run happy` and `npm run verify:s43` are green.

## Guardrails

- Do not add packages, servers, accounts, credentials, databases, or network calls.
- Keep every profile and body fake and local.
- Do not weaken the duplicate-key or mutation assertions.
