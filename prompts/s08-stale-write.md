# S08 — Audit stale writes

Audit only. Do not fix anything yet.

Two tabs read `profile_a` at version 1. Tab one saves a new name, then tab two sends a different name with the same stale `expectedVersion`. Trace the version through `updateProfile` and run `npm run verify:s08`.

Return the evidence contract from `AGENTS.md`. Report both response statuses, the final stored name, and whether any rejected operation mutated data.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s08-stale-write-fix.md`.
