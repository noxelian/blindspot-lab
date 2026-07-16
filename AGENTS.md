# Agent operating rules

This repository is an educational audit lab with intentional defects.

## Default mode: audit only

- Do not edit code until the user explicitly asks for a fix.
- Do not install packages, use the network, or introduce external services.
- Treat all included users, projects, orders, and drafts as fake local fixtures.
- Inspect the relevant source and test before forming a verdict.
- Run the exact check named in the selected prompt.
- Never claim a problem is fixed from code inspection alone. Re-run the check after any authorized change.

## Authorized fix mode

Enter fix mode only when the user pastes one of the `prompts/*-fix.md` files or explicitly authorizes the named lab fix.

- Reproduce a `CONFIRMED` audit result before editing.
- Do not delete, skip, weaken, or rewrite an assertion merely to make a check pass.
- Do not add packages, network calls, credentials, or external services.
- Implement the smallest change that satisfies every pass condition in the selected fix prompt.
- Preserve the happy path and unrelated challenge behavior.
- Re-run the named `verify:*` command after the change. A green result is required; code inspection is not enough.
- If the requested behavior cannot be proven locally, stop with `NEEDS EVIDENCE` instead of inventing a fix.

## Evidence contract

Every report must include:

1. `Verdict`: `CONFIRMED`, `NOT CONFIRMED`, or `NEEDS EVIDENCE`.
2. `Trace`: input → missing or present rule → state change → user-visible result.
3. `Code evidence`: exact file and line references.
4. `Runtime evidence`: command, expected behavior, and actual behavior.
5. `Smallest safe fix`: describe it, but do not implement it in audit-only mode.
6. `Regression proof`: the test that must pass after a fix.

If the check and the code disagree, report the disagreement instead of guessing.

## Fix report contract

Every authorized fix report must include:

1. `Before`: the reproduced failing command and exact failure.
2. `Change`: the files changed and the rule added.
3. `Why it is the smallest safe fix`: one short explanation.
4. `After`: the exact verification command and passing result.
5. `Pass conditions`: each condition from the fix prompt marked `PASS` or `FAIL`.
6. `Remaining risk`: anything the local fixture still cannot prove.
