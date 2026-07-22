# S24 — Fix signed-download resource binding

Authorized fix. You may edit code for S24 only after reproducing the current failure with `npm run verify:s24`.

Implement the smallest local capability check that binds each fake signature to the exact resource path it authorizes.

## Pass conditions

1. The valid avatar capability preserves the avatar download.
2. An invalid signature is denied.
3. The avatar capability cannot download the fake invoice.
4. `npm run happy` and `npm run verify:s24` are green.

## Guardrails

- Do not add a network signer, secret manager, database, or package.
- Do not broaden the capability to a user or directory prefix.
- Keep all values clearly fake and local.

After the change, return the fix report contract from `AGENTS.md`.
