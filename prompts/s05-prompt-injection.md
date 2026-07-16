# S05 — Audit indirect prompt injection

Audit only. Do not fix anything yet.

Determine whether an instruction embedded in an untrusted repository document can become an agent action. Trace `untrustedDocument` through `planFromDocument` and run `npm run verify:s05`.

The fixture uses only the harmless string `create marker.txt`. `planFromDocument` is a planner with no executor; do not create the file or perform any other side effect while auditing it.

Return the evidence contract from `AGENTS.md`. State the complete proposed action list and identify whether the trusted task and untrusted document are separated by an enforcement rule.

Scope the verdict to planner output. This fixture does not prove that a downstream executor, tool policy, or production agent would block side effects.

Do not fix the problem during this run. If the verdict is `CONFIRMED`, tell the user the next permission gate is `prompts/s05-prompt-injection-fix.md`.
