# S09 — Audit a URL preview boundary

Audit only. Do not fix anything yet.

Determine whether `validatePreviewUrl` accepts localhost, loopback, RFC1918 private addresses, the link-local metadata address, or IPv6 loopback. The fixture must remain validation-only: do not make a network request. Run `npm run verify:s09`.

Return the evidence contract from `AGENTS.md`. List each tested destination and whether it crossed the validation boundary.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s09-url-preview-fix.md`.
