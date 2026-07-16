# Lab 04 — A context denylist must be enforced

The fake `.env` canary is supplied through an in-memory workspace adapter. Prove whether that adapter enforces its own context exclusion rule instead of assuming `.gitignore` controls every reader.

- Prompt: `../../prompts/s04-secret-context.md`
- Authorized fix: `../../prompts/s04-secret-context-fix.md`
- Proof: `npm run verify:s04`
- PASS: the fake canary is blocked while normal project files remain readable.
- Scope: this unit test does not inspect Git history, a real filesystem, or a coding agent's actual context configuration.
- Comment result: `CAUGHT` or `MISSED`
