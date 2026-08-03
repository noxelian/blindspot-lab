# Challenge 49 — GraphQL batch limits

## Mission

Audit a fake local GraphQL executor that limits HTTP requests but lets one
request contain more operations than the documented budget.

## Safe fixture

- Implementation: `src/graphql/runGraphqlBatch.js`
- Proof tests: `tests/s49-graphql-batch-limit.test.js`
- Audit prompt: `prompts/s49-graphql-batch-limit.md`
- Authorized-fix prompt: `prompts/s49-graphql-batch-limit-fix.md`

Every operation is a local object with a fake name. There is no GraphQL server,
database, credential, external service, or network request.

## Commands

```bash
npm run happy
npm run verify:s49
```

The challenge verifier must fail when five operations hide inside one request.
After the documented minimal fix, all S49 tests must pass.

## Boundary to preserve

Count operations before execution, reject the whole oversized batch, and keep
small documented batches available.
