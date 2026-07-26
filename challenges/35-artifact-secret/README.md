# Challenge 35 — Build artifact includes a local environment file

## Mission

Audit a local artifact collector that copies every path under `app/`. Prove whether a clearly fake `app/.env` file crosses into the release artifact.

## Safe fixture

- Implementation: `src/ci/collectBuildArtifact.js`
- Proof tests: `tests/s35-artifact-secret.test.js`
- Audit prompt: `prompts/s35-artifact-secret.md`
- Authorized-fix prompt: `prompts/s35-artifact-secret-fix.md`

The collector operates on in-memory path objects only. It reads no filesystem, credentials, or environment.

## Commands

```bash
npm run happy
npm run verify:s35
```

The challenge verifier must fail on `environment files never enter the artifact`. After the documented minimal fix, all S35 tests must pass.

## Boundary to preserve

Release artifacts may include explicit application output, never environment files.
