# Challenge 28 — Secret left in an image layer

## Mission

Audit a local container-image model that copies `.env` and deletes it in a later step. Prove whether the fake secret disappears only from the final filesystem while remaining recoverable from immutable layer history.

## Safe fixture

- Implementation: `src/security/buildLayeredImage.js`
- Proof tests: `tests/s28-image-layer-secret.test.js`
- Audit prompt: `prompts/s28-image-layer-secret.md`
- Authorized-fix prompt: `prompts/s28-image-layer-secret-fix.md`

The image, application, and token are fake in-memory values. The lab does not run Docker, read local files, or use the network.

## Commands

```bash
npm run happy
npm run verify:s28
```

The challenge verifier must fail on `excluded secrets never enter an immutable image layer`. After the documented minimal fix, all S28 tests must pass.

## Boundary to preserve

Exclude secrets before build context becomes an image layer. Deleting a file in a later layer is not erasure.
