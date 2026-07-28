# Challenge 42 — Rotated refresh token still works

## Mission

Audit a fake local refresh-token family that issues a child without consuming its parent. Prove whether a stolen old token can mint another child and whether detected reuse revokes the family.

## Safe fixture

- Implementation: `src/security/rotateRefreshToken.js`
- Proof tests: `tests/s42-refresh-reuse.test.js`
- Audit prompt: `prompts/s42-refresh-reuse.md`
- Authorized-fix prompt: `prompts/s42-refresh-reuse-fix.md`

Tokens and the family are fake in-memory objects. There is no identity provider, browser cookie, credential, server, or network request.

## Commands

```bash
npm run happy
npm run verify:s42
```

The challenge verifier must fail on parent-token reuse and family revocation. After the documented minimal fix, all S42 tests must pass.

## Boundary to preserve

Consume the parent atomically; reuse revokes the entire token family before another token can be accepted.
