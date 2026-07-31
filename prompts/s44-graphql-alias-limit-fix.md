# S44 — Fix GraphQL alias work limits

Authorized fix. You may edit code for S44 only after reproducing the current
failure with `npm run verify:s44`.

Calculate the complete alias cost before running any report. Reject the whole
request without mutation when the cost exceeds the remaining budget; otherwise
charge exactly one unit per alias before execution.

## Pass conditions

1. One alias consumes one unit and returns one report.
2. An over-budget alias batch is rejected without partial execution.
3. An accepted batch consumes one unit per executed alias.
4. An empty or malformed alias list is denied without mutation.
5. `npm run happy` and `npm run verify:s44` are green.

## Guardrails

- Do not add packages, servers, databases, billing, accounts, or network calls.
- Keep every alias, report, budget, and ledger fake and local.
- Do not weaken the budget or atomic-rejection assertions.
