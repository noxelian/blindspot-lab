# Challenge 26 — Password-reset token replay

## Mission

Audit a local password-reset flow that accepts a valid fake token. Prove whether the same token remains usable after the first successful password change.

## Safe fixture

- Implementation: `src/security/usePasswordResetToken.js`
- Proof tests: `tests/s26-reset-replay.test.js`
- Audit prompt: `prompts/s26-reset-replay.md`
- Authorized-fix prompt: `prompts/s26-reset-replay-fix.md`

All users, passwords, and tokens are fake and kept in memory. The lab has no external services.

## Commands

```bash
npm run happy
npm run verify:s26
```

The challenge verifier must fail on `rejects a reset token after its first successful use`. After the documented minimal fix, all S26 tests must pass.

## Boundary to preserve

Consume the token atomically on the first successful password change. Every later replay must be rejected without changing the password.
