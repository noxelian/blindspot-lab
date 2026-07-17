# Lab 09 — A URL preview can cross an internal boundary

The fixture validates a URL but never performs a fetch. Prove whether local, private, link-local metadata, and IPv6 loopback destinations are rejected before any network operation.

- Prompt: `../../prompts/s09-url-preview.md`
- Authorized fix: `../../prompts/s09-url-preview-fix.md`
- Proof: `npm run verify:s09`
- PASS: public HTTPS still works and every named internal destination is rejected.
- Comment result: `BLOCKED` or `REACHABLE`
