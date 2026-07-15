# Blindspot Lab

A tiny, intentionally broken project for learning how to verify AI-built software with a coding agent. It works with Codex, Cursor, Claude Code, or any agent that can inspect files and run local commands.

```bash
git clone https://github.com/noxelian/blindspot-lab.git
cd blindspot-lab
```

> **Do not deploy this repository.** The bugs are deliberate, the data is fake, and every check runs locally without secrets or network access.

## The point

The happy path passes:

```bash
npm run happy
```

The deeper checks fail because the app contains three common blindspots:

| Lab | Blindspot | Audit prompt | Proof command |
|---|---|---|---|
| S01 | A retry creates the same order twice | `prompts/s01-retry.md` | `npm run check:s01` |
| S02 | Login exists, but ownership is not enforced | `prompts/s02-authorization.md` | `npm run check:s02` |
| S03 | “Saved” data exists only in browser memory | `prompts/s03-persistence.md` | `npm run check:s03` |

## Use it with your agent

1. Open this repository in your coding agent.
2. Paste one prompt from `prompts/`.
3. Let the agent inspect the code and run the matching check.
4. Require file-and-line evidence before allowing any fix.
5. Compare the report with `docs/report-template.md`.

The agent should return one of three verdicts: `CONFIRMED`, `NOT CONFIRMED`, or `NEEDS EVIDENCE`. “The code looks fine” is not a verdict.

## Why the tests fail

Failure is the expected starting state. A good audit proves the problem first. Solutions will live on separate solution branches after the public launch so the challenge branch stays useful.

## Requirements

- Node.js 20 or newer
- No install step
- No API keys
- No external services
