# Challenge 41 — API-key prefix collision

## Mission

Audit a fake local API-key lookup that identifies a record by a short display prefix instead of comparing the complete key. Prove whether a colliding key can authenticate as the first owner.

## Safe fixture

- Implementation: `src/security/authenticateApiKey.js`
- Proof tests: `tests/s41-api-key-prefix.test.js`
- Audit prompt: `prompts/s41-api-key-prefix.md`
- Authorized-fix prompt: `prompts/s41-api-key-prefix-fix.md`

Every key is an obvious fake local string. There is no database, credential, server, log, or network request.

## Commands

```bash
npm run happy
npm run verify:s41
```

The challenge verifier must fail on colliding-prefix ownership and unknown-key denial. After the documented minimal fix, all S41 tests must pass.

## Boundary to preserve

The prefix is display metadata; authentication compares the complete presented key.
