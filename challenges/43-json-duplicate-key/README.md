# Challenge 43 — Duplicate JSON keys cross the auth boundary

## Mission

Audit a fake local profile update whose authorization check reads the first
`role` key while `JSON.parse` keeps the last one. Prove whether one body can be
authorized as `user` and applied as `admin`.

## Safe fixture

- Implementation: `src/security/applyJsonProfileUpdate.js`
- Proof tests: `tests/s43-json-duplicate-key.test.js`
- Audit prompt: `prompts/s43-json-duplicate-key.md`
- Authorized-fix prompt: `prompts/s43-json-duplicate-key-fix.md`

The profile and request body are fake in-memory values. There is no server,
account, credential, database, or network request.

## Commands

```bash
npm run happy
npm run verify:s43
```

The challenge verifier must fail on duplicate-key rejection and shared-value
authorization. After the documented minimal fix, all S43 tests must pass.

## Boundary to preserve

Reject duplicate top-level keys, parse once, and use the same parsed object for
authorization and mutation.
