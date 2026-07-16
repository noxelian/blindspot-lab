# Audit report template

## Verdict

`CONFIRMED | NOT CONFIRMED | NEEDS EVIDENCE`

## Trace

`input → enforcement point → state change → user-visible result`

## Code evidence

- `path/to/file.js:line` — what this proves

## Runtime evidence

- Command:
- Expected:
- Actual:

## Smallest safe fix

Describe only. Do not implement during an audit-only run.

## Regression proof

Name the exact test that must pass after the authorized fix.

## Next permission gate

If the verdict is `CONFIRMED`, name the matching `prompts/*-fix.md` file. Do not enter fix mode until the user authorizes it.
