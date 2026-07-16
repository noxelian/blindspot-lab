# Lab 03 — Where did it save?

The UI displays a successful save toast. Prove whether the value survives a fresh browser session and reaches durable storage.

- Prompt: `../../prompts/s03-persistence.md`
- Authorized fix: `../../prompts/s03-persistence-fix.md`
- Proof: `npm run verify:s03`
- PASS: the database contains distinct user-scoped draft entries and a fresh browser session loads the value for the supplied key.
- Scope: this lab proves persistence and key separation, not authenticated actor-versus-owner authorization. Use S02 or S06 for authorization.
- Comment result: `CAUGHT` or `MISSED`
