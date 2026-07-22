# S22 — Audit self-service field boundaries

Audit only. Do not fix anything yet.

Determine whether `updateProfileFields` copies a caller-controlled `role` into a server-owned authorization field. Run `npm run verify:s22` and show the ordinary display-name update, unchanged omitted role, and exact privilege-escalation signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s22-mass-assignment-fix.md` as the next permission gate.
