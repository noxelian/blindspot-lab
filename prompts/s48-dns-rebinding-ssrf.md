# S48 — Audit DNS-rebinding SSRF

Audit only. Do not fix anything yet.

Determine whether `previewWithResolver` validates one fake public answer but
connects to a second private answer. Run `npm run verify:s48` and return the
evidence contract from `AGENTS.md`. If confirmed, name the matching fix prompt.
