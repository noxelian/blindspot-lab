# Challenge 34 — Token supplies its own verification key

## Mission

Audit a local token verifier that has a trusted `kid` mapping but also accepts an inline `jwk` from the untrusted token header. Prove whether an attacker can select a fake key and make a fake signature appear valid.

## Safe fixture

- Implementation: `src/security/verifyTokenKeySelection.js`
- Proof tests: `tests/s34-jwt-key-selection.test.js`
- Audit prompt: `prompts/s34-jwt-key-selection.md`
- Authorized-fix prompt: `prompts/s34-jwt-key-selection-fix.md`

Keys, claims, and signatures are clearly fake local strings. There is no cryptography, identity provider, or network.

## Commands

```bash
npm run happy
npm run verify:s34
```

The challenge verifier must fail on `a token cannot supply its own verification key`. After the documented minimal fix, all S34 tests must pass.

## Boundary to preserve

Only a server-owned allowlist may select a verification key.
