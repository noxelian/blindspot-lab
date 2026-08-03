# Challenge 50 — Prototype pollution

## Mission

Audit a fake local recursive merge that accepts special prototype keys and can
create an inherited authorization flag on an otherwise ordinary config object.

## Safe fixture

- Implementation: `src/security/mergeFeatureFlags.js`
- Proof tests: `tests/s50-prototype-pollution.test.js`
- Audit prompt: `prompts/s50-prototype-pollution.md`
- Authorized-fix prompt: `prompts/s50-prototype-pollution-fix.md`

The fixture mutates only the returned local object. It does not modify the
global `Object.prototype`, load external input, or make a network request.

## Commands

```bash
npm run happy
npm run verify:s50
```

The challenge verifier must fail when `__proto__` creates inherited `isAdmin`.
After the documented minimal fix, all S50 tests must pass.

## Boundary to preserve

Reject `__proto__`, `prototype`, and `constructor` at every recursion depth
before assigning values; preserve ordinary nested merges.
