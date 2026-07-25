# Challenge 31 — Secret returned in an error response

## Mission

Audit a local error serializer that returns a stable error object but also places the complete environment in a client-visible debug field. Prove whether a clearly fake token crosses the response boundary.

## Safe fixture

- Implementation: `src/security/buildErrorResponse.js`
- Proof tests: `tests/s31-error-secret.test.js`
- Audit prompt: `prompts/s31-error-secret.md`
- Authorized-fix prompt: `prompts/s31-error-secret-fix.md`

All values are fake in-memory objects. The lab reads no process environment and uses no network.

## Commands

```bash
npm run happy
npm run verify:s31
```

The challenge verifier must fail on `client-visible errors never serialize environment secrets`. After the documented minimal fix, all S31 tests must pass.

## Boundary to preserve

Client responses may expose a stable error code and safe message, never the server environment.
