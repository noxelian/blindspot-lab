# S51 — Fix Unicode identity normalization

Authorized fix. Reproduce `npm run verify:s51`, then normalize the input with
NFKC and lowercase it once before applying either the protected-handle policy
or the account lookup.

## Pass conditions

1. An ordinary mixed-case user handle still resolves.
2. The exact protected administrator handle is denied.
3. Unicode-equivalent administrator handles are denied before lookup.
4. `npm run happy` and `npm run verify:s51` are green.

Do not add packages, credentials, identity providers, servers, or network calls.
