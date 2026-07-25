# Challenge 32 — Raw header crosses an internal trust boundary

## Mission

Audit a local authorization helper that supports a verified proxy identity but also accepts `X-Internal: true` directly from the request headers. Prove whether an untrusted caller can grant itself internal access.

## Safe fixture

- Implementation: `src/security/authorizeInternalRequest.js`
- Proof tests: `tests/s32-internal-header.test.js`
- Audit prompt: `prompts/s32-internal-header.md`
- Authorized-fix prompt: `prompts/s32-internal-header-fix.md`

The request and proxy identity are fake in-memory objects. No server or network is used.

## Commands

```bash
npm run happy
npm run verify:s32
```

The challenge verifier must fail on `a raw client header cannot grant internal access`. After the documented minimal fix, all S32 tests must pass.

## Boundary to preserve

Only an identity supplied by the verified proxy adapter may cross the internal route boundary.
