# S39 — Fix OAuth state binding

Authorized fix. You may edit code for S39 only after reproducing the current failure with `npm run verify:s39`.

Before any identity mutation, require a non-empty callback `state` that exactly equals the session's pending `oauthState`, then delete the pending state so it cannot be replayed.

## Pass conditions

1. The exact pending state links the provider identity.
2. A mismatched state is denied without mutation.
3. The accepted state is consumed before the identity changes.
4. A replay is denied.
5. `npm run happy` and `npm run verify:s39` are green.

## Guardrails

- Do not add packages, servers, identity providers, credentials, redirects, or network calls.
- Keep every session and identity fake and local.
- Do not weaken the mismatch or replay assertions.
