# Challenge 30 — Valid JWT, wrong audience

## Mission

Audit a local service-token verifier that checks a fake signature and trusted issuer but ignores `aud`. Prove whether a token minted for `billing-api` is accepted by `admin-api`.

## Safe fixture

- Implementation: `src/security/verifyServiceToken.js`
- Proof tests: `tests/s30-jwt-audience.test.js`
- Audit prompt: `prompts/s30-jwt-audience.md`
- Authorized-fix prompt: `prompts/s30-jwt-audience-fix.md`

The issuer, token, signature, roles, and services are fake local objects. The lab uses no cryptographic key, identity provider, package, or network call.

## Commands

```bash
npm run happy
npm run verify:s30
```

The challenge verifier must fail on `a valid token minted for another service is denied`. After the documented minimal fix, all S30 tests must pass.

## Boundary to preserve

A valid signature proves who issued a token. Exact audience validation proves that the token was issued for this service.
