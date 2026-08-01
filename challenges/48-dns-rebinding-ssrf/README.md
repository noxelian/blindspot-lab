# Challenge 48 — DNS rebinding crosses the SSRF guard

## Mission

Audit a fake local URL preview that validates one DNS answer but resolves the
hostname again before its simulated connection.

## Safe fixture

- Implementation: `src/security/previewWithResolver.js`
- Proof tests: `tests/s48-dns-rebinding-ssrf.test.js`
- Audit prompt: `prompts/s48-dns-rebinding-ssrf.md`
- Authorized-fix prompt: `prompts/s48-dns-rebinding-ssrf-fix.md`

Hostnames and addresses are documentation-only values. The fixture never opens
a socket, fetches a URL, reads cloud metadata, or uses the network.

## Commands

```bash
npm run happy
npm run verify:s48
```

The challenge verifier must fail when the second DNS answer becomes loopback.
After the documented minimal fix, all S48 tests must pass.

## Boundary to preserve

Resolve once, reject non-public addresses, and bind the simulated connection to
the exact validated address.
