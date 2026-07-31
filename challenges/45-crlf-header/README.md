# Challenge 45 — A filename injects response headers

## Mission

Audit a fake local download helper that copies a filename into
`Content-Disposition`. Prove whether carriage returns, line feeds, or quotes
can escape the filename parameter.

## Safe fixture

- Implementation: `src/http/buildDownloadHeaders.js`
- Proof tests: `tests/s45-crlf-header.test.js`
- Audit prompt: `prompts/s45-crlf-header.md`
- Authorized-fix prompt: `prompts/s45-crlf-header-fix.md`

Filenames and headers are fake local strings. There is no HTTP server, cookie,
browser session, response, file download, or network request.

## Commands

```bash
npm run happy
npm run verify:s45
```

The challenge verifier must fail on CRLF and quote safety. After the documented
minimal fix, all S45 tests must pass.

## Boundary to preserve

Reject control characters and serialize the remaining filename as one encoded
`filename*` parameter.
