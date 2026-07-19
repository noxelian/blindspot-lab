# S14 — Audit image upload content validation

Audit only. Do not fix anything yet.

Determine whether `validateImageUpload` trusts the `.png` filename without checking the local byte signature. Run `npm run verify:s14` and show the filename, first bytes, and decision for both fixtures.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s14-upload-content-fix.md` as the next permission gate.
