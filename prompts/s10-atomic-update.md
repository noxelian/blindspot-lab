# S10 — Audit an atomic update

Audit only. Do not fix anything yet.

Determine whether `updateProfileAtomic` changes any shared profile field before the full patch is validated. Run `npm run verify:s10`. Show the profile before and after the rejected update.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s10-atomic-update-fix.md` as the next permission gate.
