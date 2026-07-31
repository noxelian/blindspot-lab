# S45 — Audit filename response splitting

Audit only. Do not fix anything yet.

Determine whether `buildDownloadHeaders` copies CRLF or quote characters into a
fake `Content-Disposition` value. Run `npm run verify:s45` and show the exact
local header string.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`,
identify `prompts/s45-crlf-header-fix.md` as the next permission gate.
