# S20 — Audit pull_request_target token exposure

Audit only. Do not fix anything yet.

Determine whether `processPullRequestTarget` executes untrusted pull-request code with a repository token. Run `npm run verify:s20` and show the normal triage-label path plus the exact execution and token-exposure signals.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s20-pwn-request-fix.md` as the next permission gate.
