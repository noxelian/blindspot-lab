# Challenge 46 — JWT algorithm confusion

## Mission

Audit a fake local verifier that expects RS256 but lets the token choose HS256
and reuses the public verification key as an HMAC secret.

## Safe fixture

- Implementation: `src/security/verifyAlgorithmBoundToken.js`
- Proof tests: `tests/s46-jwt-algorithm-confusion.test.js`
- Audit prompt: `prompts/s46-jwt-algorithm-confusion.md`
- Authorized-fix prompt: `prompts/s46-jwt-algorithm-confusion-fix.md`

Tokens and keys are obvious fake strings. There is no identity provider,
credential, account, cryptographic library, server, or network request.

## Commands

```bash
npm run happy
npm run verify:s46
```

The challenge verifier must fail when HS256 reuses the public key. After the
documented minimal fix, all S46 tests must pass.

## Boundary to preserve

Pin the expected algorithm before verification and keep public-key and HMAC
verification paths separate.
