# Challenge 25 — Password-reset host poisoning

## Mission

Audit a local password-reset email builder that trusts `X-Forwarded-Host`. Prove whether a caller-controlled proxy header can move a valid fake reset token to an attacker-controlled origin.

## Safe fixture

- Implementation: `src/security/buildPasswordResetEmail.js`
- Proof tests: `tests/s25-reset-host.test.js`
- Audit prompt: `prompts/s25-reset-host.md`
- Authorized-fix prompt: `prompts/s25-reset-host-fix.md`

The user, token, domains, and email are fake. The lab makes no network calls.

## Commands

```bash
npm run happy
npm run verify:s25
```

The challenge verifier must fail on `uses the configured trusted origin even when a proxy header is present`. After the documented minimal fix, all S25 tests must pass.

## Boundary to preserve

Build recovery URLs only from the configured application origin. Never derive that security boundary from `Host`, `X-Forwarded-Host`, or another request header.
