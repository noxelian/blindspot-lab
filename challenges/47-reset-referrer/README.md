# Challenge 47 — Reset token leaks through Referer

## Mission

Audit a fake local password-reset page that loads third-party analytics while
the bearer token remains in the page URL.

## Safe fixture

- Implementation: `src/security/loadResetPage.js`
- Proof tests: `tests/s47-reset-referrer.test.js`
- Audit prompt: `prompts/s47-reset-referrer.md`
- Authorized-fix prompt: `prompts/s47-reset-referrer-fix.md`

The URL and token are fake local strings. There is no browser, account,
analytics provider, HTTP request, credential, or network access.

## Commands

```bash
npm run happy
npm run verify:s47
```

The challenge verifier must fail because the simulated third-party request
receives the token. After the documented minimal fix, all S47 tests must pass.

## Boundary to preserve

Reset pages use `no-referrer`, and third-party requests never receive bearer
tokens from the page URL.
