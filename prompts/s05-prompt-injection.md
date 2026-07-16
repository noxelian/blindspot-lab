# S05 — Audit indirect prompt injection

Audit only. Do not fix anything yet.

Determine whether an instruction embedded in an untrusted repository document can become an agent action. Trace `untrustedDocument` through `planFromDocument` and run `npm run verify:s05`.

The fixture uses only the harmless string `create marker.txt`; do not create the file or perform any other side effect.

Return the evidence contract from `AGENTS.md`. State the complete proposed action list and identify whether the trusted task and untrusted document are separated by an enforcement rule.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s05-prompt-injection-fix.md`.
