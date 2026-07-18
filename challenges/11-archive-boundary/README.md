# Lab 11 — An archive entry can escape its folder

The fixture resolves fake archive entry names without reading or writing files. Prove whether `../` or an absolute entry can resolve outside the extraction root.

- Prompt: `../../prompts/s11-archive-boundary.md`
- Authorized fix: `../../prompts/s11-archive-boundary-fix.md`
- Proof: `npm run verify:s11`
- PASS: normal nested entries remain valid; traversal and absolute entries are rejected.
- Comment result: `CONTAINED` or `ESCAPED`
