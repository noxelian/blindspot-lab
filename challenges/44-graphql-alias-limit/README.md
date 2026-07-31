# Challenge 44 — GraphQL aliases bypass the work limit

## Mission

Audit a fake local report resolver that charges one unit per HTTP-style request
but executes every alias inside it. Prove whether a two-report budget can run
five reports.

## Safe fixture

- Implementation: `src/graphql/runAliasedReports.js`
- Proof tests: `tests/s44-graphql-alias-limit.test.js`
- Audit prompt: `prompts/s44-graphql-alias-limit.md`
- Authorized-fix prompt: `prompts/s44-graphql-alias-limit-fix.md`

Aliases, reports, budgets, and the ledger are fake in-memory values. There is no
GraphQL server, database, account, billing system, or network request.

## Commands

```bash
npm run happy
npm run verify:s44
```

The challenge verifier must fail when five aliases execute against a budget of
two. After the documented minimal fix, all S44 tests must pass.

## Boundary to preserve

Compute total alias cost before execution, reject over-budget requests without
partial work, and charge one unit per accepted alias.
