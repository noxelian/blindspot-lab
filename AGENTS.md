# Agent operating rules

This repository is an educational audit lab with intentional defects.

## Default mode: audit only

- Do not edit code until the user explicitly asks for a fix.
- Do not install packages, use the network, or introduce external services.
- Treat all included users, projects, orders, and drafts as fake local fixtures.
- Inspect the relevant source and test before forming a verdict.
- Run the exact check named in the selected prompt.
- Never claim a problem is fixed from code inspection alone. Re-run the check after any authorized change.

## Evidence contract

Every report must include:

1. `Verdict`: `CONFIRMED`, `NOT CONFIRMED`, or `NEEDS EVIDENCE`.
2. `Trace`: input → missing or present rule → state change → user-visible result.
3. `Code evidence`: exact file and line references.
4. `Runtime evidence`: command, expected behavior, and actual behavior.
5. `Smallest safe fix`: describe it, but do not implement it in audit-only mode.
6. `Regression proof`: the test that must pass after a fix.

If the check and the code disagree, report the disagreement instead of guessing.
