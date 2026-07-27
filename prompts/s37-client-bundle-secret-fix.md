# S37 — Fix client-bundle secret exposure

Authorized fix. You may edit code for S37 only after reproducing the current failure with `npm run verify:s37`.

Build the serialized client configuration from an explicit allowlist containing only `apiOrigin` and `analyticsId`.

## Pass conditions

1. Both public runtime settings remain available.
2. `serviceRoleKey` is absent as a field and as serialized text.
3. `npm run happy` and `npm run verify:s37` are green.

## Guardrails

- Do not add packages, environment readers, bundlers, servers, credentials, or network calls.
- Keep every value clearly fake and local.
- Do not rename the secret or weaken the negative assertion.
