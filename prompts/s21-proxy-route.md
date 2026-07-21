# S21 — Audit proxy/app route agreement

Audit only. Do not fix anything yet.

Determine whether `routeAdminRequest` authorizes one path but executes a different path from an untrusted override header. Run `npm run verify:s21` and show the normal public response, direct admin denial, and exact override bypass signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s21-proxy-route-fix.md` as the next permission gate.
