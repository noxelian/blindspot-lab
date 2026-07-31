# S43 — Audit duplicate JSON authorization keys

Audit only. Do not fix anything yet.

Determine whether `applyJsonProfileUpdate` can authorize the first fake `role`
value but apply a later duplicate value. Run `npm run verify:s43` and show the
before/after profile evidence.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`,
identify `prompts/s43-json-duplicate-key-fix.md` as the next permission gate.
