# S24 — Audit signed-download resource binding

Audit only. Do not fix anything yet.

Determine whether `readSignedDownload` validates a user-scoped signature without binding it to the exact resource path. Run `npm run verify:s24` and show the intended avatar download, invalid-signature denial, and exact cross-resource read signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s24-signed-download-fix.md` as the next permission gate.
