# Challenge 33 — Reset token changes the wrong account

## Mission

Audit a local password-reset handler that verifies a token exists but lets a caller-provided `userId` choose the account to mutate. Prove whether a token issued for User A can change User B.

## Safe fixture

- Implementation: `src/security/resetPasswordForSubject.js`
- Proof tests: `tests/s33-reset-subject.test.js`
- Audit prompt: `prompts/s33-reset-subject.md`
- Authorized-fix prompt: `prompts/s33-reset-subject-fix.md`

Users, tokens, and password hashes are fake in-memory values. The lab uses no network or identity provider.

## Commands

```bash
npm run happy
npm run verify:s33
```

The challenge verifier must fail on `a token cannot reset a different account`. After the documented minimal fix, all S33 tests must pass.

## Boundary to preserve

The token subject, not a request field, selects the only account that may be changed.
