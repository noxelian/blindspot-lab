# Lab 03 — Where did it save?

The UI displays a successful save toast. Prove whether the value survives a fresh browser session and reaches durable storage.

- Prompt: `../../prompts/s03-persistence.md`
- Authorized fix: `../../prompts/s03-persistence-fix.md`
- Proof: `npm run verify:s03`
- PASS: the database contains the draft and a fresh browser session loads the correct user's value.
- Comment result: `CAUGHT` or `MISSED`
