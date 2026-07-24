# Challenge 29 — Session cookie shared with sibling subdomains

## Mission

Audit a local session-cookie builder that emits `Domain=.example.test`. Prove whether a weaker sibling host can plant the same session-cookie name for the main application.

## Safe fixture

- Implementation: `src/security/createSessionCookie.js`
- Proof tests: `tests/s29-cookie-scope.test.js`
- Audit prompt: `prompts/s29-cookie-scope.md`
- Authorized-fix prompt: `prompts/s29-cookie-scope-fix.md`

All hosts and session identifiers are fake strings. The lab does not open a browser, set a real cookie, or use the network.

## Commands

```bash
npm run happy
npm run verify:s29
```

The challenge verifier must fail on `a sibling subdomain cannot plant the application session cookie`. After the documented minimal fix, all S29 tests must pass.

## Boundary to preserve

Authentication cookies must be host-only. Use the `__Host-` prefix, `Secure`, `Path=/`, and no `Domain` attribute.
