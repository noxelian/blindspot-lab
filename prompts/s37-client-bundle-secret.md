# S37 — Audit client-bundle secret exposure

Audit only. Do not fix anything yet.

Determine whether `createClientBundle` serializes the fake `serviceRoleKey` into browser-readable output. Run `npm run verify:s37` and show the public-field success and server-key exposure signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s37-client-bundle-secret-fix.md` as the next permission gate.
