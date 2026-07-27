# Challenge 37 — Server secret ships in the client bundle

## Mission

Audit a local client-config serializer that mixes public runtime settings with a fake server-only service-role key. Prove whether the key becomes readable browser data.

## Safe fixture

- Implementation: `src/build/createClientBundle.js`
- Proof tests: `tests/s37-client-bundle-secret.test.js`
- Audit prompt: `prompts/s37-client-bundle-secret.md`
- Authorized-fix prompt: `prompts/s37-client-bundle-secret-fix.md`

Every value is fake and in memory. The lab does not read environment files, build a real application, or contact a service.

## Commands

```bash
npm run happy
npm run verify:s37
```

The challenge verifier must fail on `a server-only key never enters the client bundle`. After the documented minimal fix, all S37 tests must pass.

## Boundary to preserve

Client configuration is an explicit allowlist of public fields, never a copy of server configuration.
