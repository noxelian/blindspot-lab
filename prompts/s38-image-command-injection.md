# S38 — Audit image command injection

Audit only. Do not fix anything yet.

Determine whether `buildImageCommand` concatenates a filename and shell control text into one executable string. Run `npm run verify:s38` and show the structured-argument contract the current fixture violates.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s38-image-command-injection-fix.md` as the next permission gate.
