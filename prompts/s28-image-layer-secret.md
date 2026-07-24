# S28 — Audit secret exposure in image layers

Audit only. Do not fix anything yet.

Determine whether `buildLayeredImage` copies a fake `.env` value into immutable history before deleting it from the final filesystem. Run `npm run verify:s28` and show the preserved application file, absent final `.env`, and exact layer-recovery signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s28-image-layer-secret-fix.md` as the next permission gate.
