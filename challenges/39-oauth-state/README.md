# Challenge 39 — OAuth callback ignores one-time state

## Mission

Audit a fake local OAuth callback that links a provider identity without comparing the callback `state` to the session's pending one-time value. Prove whether a mismatched or replayed callback can change the link.

## Safe fixture

- Implementation: `src/security/completeOAuthLogin.js`
- Proof tests: `tests/s39-oauth-state.test.js`
- Audit prompt: `prompts/s39-oauth-state.md`
- Authorized-fix prompt: `prompts/s39-oauth-state-fix.md`

Sessions, provider identities, and state values are fake in-memory objects. There is no server, provider, browser redirect, credential, or network request.

## Commands

```bash
npm run happy
npm run verify:s39
```

The challenge verifier must fail on mismatched-state denial and one-time consumption. After the documented minimal fix, all S39 tests must pass.

## Boundary to preserve

The exact pending state is checked and consumed before any identity mutation.
