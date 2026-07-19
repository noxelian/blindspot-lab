# Challenge 14 — The PNG is HTML in disguise

The upload validator trusts a `.png` filename while the local bytes contain a clearly fake HTML fixture.

1. Paste `prompts/s14-upload-content.md` into your coding agent.
2. Require the evidence contract and the exact output of `npm run verify:s14`.
3. If the verdict is `CONFIRMED`, paste `prompts/s14-upload-content-fix.md`.

The vulnerable check must fail without opening, storing, or executing the payload. The authorized minimal fix requires the expected extension and PNG signature.
