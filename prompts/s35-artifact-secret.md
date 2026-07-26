# S35 — Audit build-artifact secret boundary

Audit only. Do not fix anything yet.

Determine whether `collectBuildArtifact` includes the clearly fake `app/.env` object because it copies every `app/` path. Run `npm run verify:s35` and show the normal-output inclusion, workspace-note exclusion, and environment-file inclusion signal.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s35-artifact-secret-fix.md` as the next permission gate.
