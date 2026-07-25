# S32 — Audit a spoofable internal header

Audit only. Do not fix anything yet.

Determine whether `authorizeInternalRequest` accepts caller-controlled `X-Internal: true` as equivalent to a verified proxy identity. Run `npm run verify:s32` and show the public, verified-proxy, and raw-header paths.

Return the evidence contract from `AGENTS.md`. If the verdict is `CONFIRMED`, identify `prompts/s32-internal-header-fix.md` as the next permission gate.
