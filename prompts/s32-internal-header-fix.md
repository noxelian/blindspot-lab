# S32 — Fix the internal-header trust boundary

Authorized fix. You may edit code for S32 only after reproducing the current failure with `npm run verify:s32`.

Authorize only `request.verifiedProxy.internal === true`. Ignore the raw `X-Internal` request header.

## Pass conditions

1. Public requests remain denied.
2. A verified proxy identity remains accepted.
3. A caller-controlled `X-Internal` header is denied.
4. `npm run happy` and `npm run verify:s32` are green.

## Guardrails

- Do not add packages, servers, network calls, shared secrets, or IP allowlists.
- Do not weaken the raw-header assertion.

After the change, return the fix report contract from `AGENTS.md`.
