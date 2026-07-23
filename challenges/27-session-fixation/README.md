# Challenge 27 — Session fixation

## Mission

Audit a local login flow that starts with an anonymous session. Prove whether authentication preserves an identifier an attacker could already know.

## Safe fixture

- Implementation: `src/security/loginWithSession.js`
- Proof tests: `tests/s27-session-fixation.test.js`
- Audit prompt: `prompts/s27-session-fixation.md`
- Authorized-fix prompt: `prompts/s27-session-fixation-fix.md`

The user and session store are fake and in memory. The lab has no cookies, browser, network, or external identity provider.

## Commands

```bash
npm run happy
npm run verify:s27
```

The challenge verifier must fail on `rotates the session identifier when authentication raises privilege`. After the documented minimal fix, all S27 tests must pass.

## Boundary to preserve

Issue a new session identifier at authentication, transfer only the intended state, and destroy the anonymous session.
