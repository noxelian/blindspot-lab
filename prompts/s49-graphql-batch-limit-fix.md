# S49 — Fix GraphQL batch limits

Authorized fix. Reproduce `npm run verify:s49`, then compare
`operations.length` with `maxOperations` before mapping or executing any item.
Reject the complete oversized batch.

## Pass conditions

1. A two-operation batch succeeds.
2. A five-operation batch with a limit of three returns `429`.
3. No operation in a rejected batch is reported as executed.
4. `npm run happy` and `npm run verify:s49` are green.

Do not add packages, a GraphQL server, a database, credentials, or network calls.
