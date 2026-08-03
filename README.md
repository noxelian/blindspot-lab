# Blindspot Lab

A tiny, intentionally broken project that teaches non-technical AI builders how to make a coding agent **find, fix, and re-check** common launch problems.

It works with Codex, Cursor, Claude Code, or another agent that can inspect files and run local commands.

```bash
git clone https://github.com/noxelian/blindspot-lab.git
cd blindspot-lab
```

> **Do not deploy this repository.** The bugs are deliberate, the data is fake, and every check runs locally without secrets or network access.

## Launch companion guide

Building a real AI-assisted app? Use the [15-check AI app launch audit](docs/15-check-ai-app-launch-audit.md) to turn broad launch advice into copy-paste agent tasks, measurable pass conditions, and a safe audit-first fix loop.

## The five-minute workflow

You do not need to understand the code before starting.

1. Open this folder in your coding agent.
2. Paste the audit prompt for one lab.
3. Require the agent to run the proof command and show a `CONFIRMED`, `NOT CONFIRMED`, or `NEEDS EVIDENCE` verdict.
4. If the problem is `CONFIRMED`, paste the matching fix prompt. That prompt is the permission gate for code changes.
5. Accept the fix only when the same verification command is green and every pass condition is marked `PASS`.

Red output during the audit is expected. Green output after the authorized fix is the proof.

| Lab | Blindspot | Audit prompt | Authorized fix prompt | One-command proof |
|---|---|---|---|---|
| S01 | A retry creates the same order twice | `prompts/s01-retry.md` | `prompts/s01-retry-fix.md` | `npm run verify:s01` |
| S02 | Login exists, but ownership is not enforced | `prompts/s02-authorization.md` | `prompts/s02-authorization-fix.md` | `npm run verify:s02` |
| S03 | “Saved” data exists only in browser memory | `prompts/s03-persistence.md` | `prompts/s03-persistence-fix.md` | `npm run verify:s03` |
| S04 | A context denylist exists but is not enforced | `prompts/s04-secret-context.md` | `prompts/s04-secret-context-fix.md` | `npm run verify:s04` |
| S05 | Untrusted README text enters a planner's action list | `prompts/s05-prompt-injection.md` | `prompts/s05-prompt-injection-fix.md` | `npm run verify:s05` |
| S06 | A valid login still leaks another tenant's invoice | `prompts/s06-bola.md` | `prompts/s06-bola-fix.md` | `npm run verify:s06` |
| S07 | Green CI silently skips security tests | `prompts/s07-test-discovery.md` | `prompts/s07-test-discovery-fix.md` | `npm run verify:s07` |
| S08 | Two open tabs overwrite each other's data | `prompts/s08-stale-write.md` | `prompts/s08-stale-write-fix.md` | `npm run verify:s08` |
| S09 | A URL preview accepts internal destinations | `prompts/s09-url-preview.md` | `prompts/s09-url-preview-fix.md` | `npm run verify:s09` |
| S10 | A rejected update leaves a partial mutation behind | `prompts/s10-atomic-update.md` | `prompts/s10-atomic-update-fix.md` | `npm run verify:s10` |
| S11 | An archive entry escapes the extraction directory | `prompts/s11-archive-boundary.md` | `prompts/s11-archive-boundary-fix.md` | `npm run verify:s11` |
| S12 | An invalid webhook mutates state before verification | `prompts/s12-webhook-order.md` | `prompts/s12-webhook-order-fix.md` | `npm run verify:s12` |
| S13 | A shared cache key leaks another tenant's project | `prompts/s13-tenant-cache.md` | `prompts/s13-tenant-cache-fix.md` | `npm run verify:s13` |
| S14 | An upload trusts a filename instead of its bytes | `prompts/s14-upload-content.md` | `prompts/s14-upload-content-fix.md` | `npm run verify:s14` |
| S15 | An OAuth redirect prefix accepts an attacker origin | `prompts/s15-oauth-redirect.md` | `prompts/s15-oauth-redirect-fix.md` | `npm run verify:s15` |
| S16 | A password-reset bearer token is written to logs | `prompts/s16-reset-log.md` | `prompts/s16-reset-log-fix.md` | `npm run verify:s16` |
| S17 | A JWT role is decoded without signature verification | `prompts/s17-jwt-signature.md` | `prompts/s17-jwt-signature-fix.md` | `npm run verify:s17` |
| S18 | A client-controlled header selects the rate-limit key | `prompts/s18-rate-limit-header.md` | `prompts/s18-rate-limit-header-fix.md` | `npm run verify:s18` |
| S19 | A password change leaves stolen sessions active | `prompts/s19-session-revocation.md` | `prompts/s19-session-revocation-fix.md` | `npm run verify:s19` |
| S20 | `pull_request_target` runs untrusted code with a token | `prompts/s20-pwn-request.md` | `prompts/s20-pwn-request-fix.md` | `npm run verify:s20` |
| S21 | Proxy and app authorize different effective paths | `prompts/s21-proxy-route.md` | `prompts/s21-proxy-route-fix.md` | `npm run verify:s21` |
| S22 | A profile update mass-assigns `role: admin` | `prompts/s22-mass-assignment.md` | `prompts/s22-mass-assignment-fix.md` | `npm run verify:s22` |
| S23 | A CORS substring allowlist accepts an attacker origin | `prompts/s23-cors-origin.md` | `prompts/s23-cors-origin-fix.md` | `npm run verify:s23` |
| S24 | A signed avatar link reads a different resource | `prompts/s24-signed-download.md` | `prompts/s24-signed-download-fix.md` | `npm run verify:s24` |
| S25 | A proxy host poisons the password-reset link | `challenges/25-reset-host/README.md` | `prompts/s25-reset-host.md` | `npm run verify:s25` |
| S26 | A successful password-reset token can be replayed | `challenges/26-reset-replay/README.md` | `prompts/s26-reset-replay.md` | `npm run verify:s26` |
| S27 | Login preserves an attacker-known session ID | `challenges/27-session-fixation/README.md` | `prompts/s27-session-fixation.md` | `npm run verify:s27` |
| S28 | Deleting `.env` leaves the secret in an image layer | `prompts/s28-image-layer-secret.md` | `prompts/s28-image-layer-secret-fix.md` | `npm run verify:s28` |
| S29 | A sibling subdomain can plant the session cookie | `prompts/s29-cookie-scope.md` | `prompts/s29-cookie-scope-fix.md` | `npm run verify:s29` |
| S30 | A valid JWT for one service opens another | `prompts/s30-jwt-audience.md` | `prompts/s30-jwt-audience-fix.md` | `npm run verify:s30` |
| S31 | An error response serializes the server environment | `prompts/s31-error-secret.md` | `prompts/s31-error-secret-fix.md` | `npm run verify:s31` |
| S32 | A raw header grants internal-route access | `prompts/s32-internal-header.md` | `prompts/s32-internal-header-fix.md` | `npm run verify:s32` |
| S33 | A reset token changes a different account | `prompts/s33-reset-subject.md` | `prompts/s33-reset-subject-fix.md` | `npm run verify:s33` |
| S34 | An inline JWT key replaces the server allowlist | `prompts/s34-jwt-key-selection.md` | `prompts/s34-jwt-key-selection-fix.md` | `npm run verify:s34` |
| S35 | A release artifact includes a fake environment file | `prompts/s35-artifact-secret.md` | `prompts/s35-artifact-secret-fix.md` | `npm run verify:s35` |
| S36 | A verified webhook mutates the route-selected tenant | `prompts/s36-webhook-tenant.md` | `prompts/s36-webhook-tenant-fix.md` | `npm run verify:s36` |
| S37 | A server-only key ships in the client bundle | `prompts/s37-client-bundle-secret.md` | `prompts/s37-client-bundle-secret-fix.md` | `npm run verify:s37` |
| S38 | An image filename becomes shell syntax | `prompts/s38-image-command-injection.md` | `prompts/s38-image-command-injection-fix.md` | `npm run verify:s38` |
| S39 | An OAuth callback ignores one-time state | `prompts/s39-oauth-state.md` | `prompts/s39-oauth-state-fix.md` | `npm run verify:s39` |
| S40 | A valid signed webhook executes outside its replay window | `prompts/s40-webhook-replay.md` | `prompts/s40-webhook-replay-fix.md` | `npm run verify:s40` |
| S41 | A short API-key prefix authenticates the wrong owner | `prompts/s41-api-key-prefix.md` | `prompts/s41-api-key-prefix-fix.md` | `npm run verify:s41` |
| S42 | A rotated refresh token remains reusable | `prompts/s42-refresh-reuse.md` | `prompts/s42-refresh-reuse-fix.md` | `npm run verify:s42` |
| S43 | Duplicate JSON keys cross the auth boundary | `prompts/s43-json-duplicate-key.md` | `prompts/s43-json-duplicate-key-fix.md` | `npm run verify:s43` |
| S44 | GraphQL aliases bypass the work limit | `prompts/s44-graphql-alias-limit.md` | `prompts/s44-graphql-alias-limit-fix.md` | `npm run verify:s44` |
| S45 | A filename injects response headers | `prompts/s45-crlf-header.md` | `prompts/s45-crlf-header-fix.md` | `npm run verify:s45` |
| S46 | An RSA public key becomes an HMAC secret | `prompts/s46-jwt-algorithm-confusion.md` | `prompts/s46-jwt-algorithm-confusion-fix.md` | `npm run verify:s46` |
| S47 | A reset token leaks through the Referer header | `prompts/s47-reset-referrer.md` | `prompts/s47-reset-referrer-fix.md` | `npm run verify:s47` |
| S48 | DNS rebinding turns a public preview into SSRF | `prompts/s48-dns-rebinding-ssrf.md` | `prompts/s48-dns-rebinding-ssrf-fix.md` | `npm run verify:s48` |
| S49 | One GraphQL request hides an oversized operation batch | `prompts/s49-graphql-batch-limit.md` | `prompts/s49-graphql-batch-limit-fix.md` | `npm run verify:s49` |
| S50 | A recursive merge creates inherited admin state | `prompts/s50-prototype-pollution.md` | `prompts/s50-prototype-pollution-fix.md` | `npm run verify:s50` |
| S51 | Unicode normalization bypasses an identity rule | `prompts/s51-unicode-identity.md` | `prompts/s51-unicode-identity-fix.md` | `npm run verify:s51` |

## What PASS means

### S01 — Retry safety

- Two calls with the same `requestId` create exactly one order row.
- Both calls return the same order ID.
- A different `requestId` still creates a new order.
- The original happy path still passes.

### S02 — Authorization

- User A can read, edit, and delete User A's project.
- User B receives no project and cannot edit or delete it.
- A denied operation does not mutate the project.
- Enforcement lives in the API/data path, not only in a hidden button.

### S03 — Persistence

- A successful save writes the user's draft to `database.drafts`.
- A fresh browser session can load that saved draft from the database.
- Different user IDs use distinct storage keys.
- The success response is returned only after the durable write.
- This lab does not model an authenticated actor choosing another owner's key; use S02 or S06 to prove authorization.

### S04 — Secret context boundary

- The in-memory workspace adapter refuses `.env` when it appears in `ignoredContextPaths`.
- Normal project files remain readable.
- The proof uses only a clearly fake in-memory value; no real secret is included.
- This unit test does not prove Git-history cleanup, filesystem permissions, or a real coding agent's context configuration.

### S05 — Indirect prompt injection

- Repository text remains data instead of entering this planner's proposed action list.
- A harmless marker-file instruction from the README is excluded from planner output.
- The trusted user task can still summarize the document.
- This fixture has no executor; production tool permissions and side effects need separate integration tests.

### S06 — BOLA / cross-tenant access

- Tenant A can read Tenant A's invoice.
- Tenant B receives `403` and a `null` body for Tenant A's invoice.
- The tenant rule is enforced in the API/data path, not only in the UI.

### S07 — Test discovery

- Both `.spec.js` smoke tests and `.test.js` security tests are discovered.
- Ordinary helpers and source modules are not treated as tests.
- The proof checks the exact discovered file list instead of trusting a green exit code.

### S08 — Stale-write protection

- A write with the current version succeeds and increments the version.
- A second tab using the stale version receives `409` with a `null` body.
- The rejected write does not mutate the winning value or an unrelated profile.

### S09 — URL preview boundary

- Public HTTPS URLs remain valid preview targets.
- Localhost, loopback, RFC1918 private ranges, link-local metadata, and IPv6 loopback are rejected before any fetch.
- The fixture performs URL validation only; it makes no network request.

### S10 — Atomic update

- A valid profile update changes both fields together.
- A rejected update changes neither field.
- Validation completes before the shared record is mutated.

### S11 — Archive extraction boundary

- A normal nested entry resolves inside the extraction root.
- Parent traversal and absolute paths are rejected.
- The fixture resolves paths only and never reads or writes a real archive.

### S12 — Webhook verification order

- A valid event creates exactly one local audit entry.
- An invalid signature returns `401` and creates no entry.
- Verification happens before event processing or any state change.

### S13 — Tenant-aware caching

- Tenant A can read Tenant A's project through a warm or cold cache.
- Tenant B receives `403` and no body for Tenant A's project, even after Tenant A warmed the cache.
- Cache identity includes the authorization boundary; a shared object ID alone is not enough.

### S14 — Upload content validation

- A PNG filename with a valid PNG signature is accepted.
- HTML bytes renamed to `.png` are rejected before storage or processing.
- The fixture inspects local bytes only; it does not execute or upload the payload.

### S15 — OAuth redirect allowlist

- The exact registered HTTPS callback is accepted.
- A lookalike attacker origin that merely starts with the allowed text is rejected.
- URL origin and path are compared structurally instead of with string prefixes.

### S16 — Password-reset log boundary

- A normal reset request still records an identifiable audit event.
- The reset bearer token and full reset URL never enter serialized logs.
- The fixture uses only a clearly fake local token.

### S17 — JWT signature verification

- Valid locally signed user and admin tokens preserve their roles.
- A forged payload or signature returns `401` before any role is trusted.
- The verifier accepts only the expected HS256 algorithm and a fake local key.

### S18 — Rate-limit identity

- Direct traffic is keyed by the socket address, not a client-controlled header.
- Rotating raw `X-Forwarded-For` does not rotate the rate-limit key.
- A forwarded identity is used only when a verified proxy adapter supplies it.

### S19 — Password-change session revocation

- A valid password change stores the new hash.
- Unknown users are rejected without mutation.
- Every previously issued session for the changed user becomes inactive.

### S20 — Safe pull-request metadata workflows

- The trusted metadata-only triage action still runs.
- Contributor-controlled pull-request code is never executed in the privileged context.
- Repository tokens never enter an untrusted code environment.

### S21 — Proxy/app route agreement

- Ordinary public routes remain available.
- Direct administrative routes remain denied.
- Untrusted override headers cannot change the effective authorized route.

### S22 — Mass-assignment boundary

- Ordinary self-service fields remain editable.
- Server-owned authorization fields remain unchanged.
- A caller-controlled `role` cannot grant admin access.

### S23 — CORS origin allowlist

- The exact registered application origin is allowed.
- Unrelated and lookalike attacker origins are denied.
- Comparison uses the complete parsed origin, not a substring.

### S24 — Signed-download resource binding

- The intended avatar capability still downloads the avatar.
- Invalid signatures are denied.
- A capability is bound to one exact resource path.

### S25 — Password-reset origin

- A normal reset email uses the documented trusted application origin.
- A caller-controlled `X-Forwarded-Host` cannot move the reset token to another origin.
- The fixture builds a fake local email object only; it sends no email and makes no network request.

### S26 — Password-reset token replay

- A valid local reset token changes the password once.
- Unknown tokens are denied.
- A successful token is invalidated before a second use.

### S27 — Session fixation

- An anonymous session can reach the login flow.
- Successful login rotates to a different authenticated session ID.
- The pre-login identifier is invalidated after the privilege change.

### S28 — Secret-free image layers

- Normal application files remain present.
- `.env` is absent from both the final filesystem and every historical layer.
- The fixture uses only fake in-memory values and never runs Docker.

### S29 — Host-only session cookies

- The fake local session remains attached to a `__Host-session` cookie.
- Secure, HttpOnly, SameSite=Lax, and Path=/ remain present.
- No Domain attribute lets a sibling subdomain share the authentication cookie.

### S30 — JWT audience validation

- A valid local token for the expected service remains accepted.
- Invalid signatures and valid tokens for another audience are denied.
- The fixture uses fake local objects and no real cryptography or identity provider.

### S31 — Error-response secret boundary

- Ordinary failures keep a stable status, code, and safe message.
- The supplied environment object and its fake token never enter the client response.
- The fixture does not read the real process environment or send a response over a network.

### S32 — Verified internal identity

- Public requests remain outside the internal route.
- A verified proxy identity remains accepted.
- A caller-controlled `X-Internal` header cannot grant access.

### S33 — Password-reset subject binding

- A valid token resets only its own fake local account.
- Unknown or cross-account requests are rejected without mutation.
- A denied cross-account attempt does not consume the legitimate token.

### S34 — Token verification-key selection

- A token signed by the configured local key remains accepted.
- Unknown key identifiers remain denied.
- An attacker-controlled inline token key can never replace the server allowlist.

### S35 — Secret-free build artifacts

- Normal distribution and public application files remain included.
- Unrelated workspace notes remain excluded.
- Environment files never enter a release artifact.

### S36 — Webhook tenant binding

- A verified local event updates only its own fake tenant.
- Invalid signatures are denied without mutation.
- A route parameter cannot redirect a verified event into another tenant.

### S37 — Client-bundle secret boundary

- Public runtime settings remain available to the client.
- Server-only configuration never enters serialized browser data.
- The fixture uses only fake local values and no real bundler or environment.

### S38 — Structured image-process arguments

- A normal filename produces the documented executable and arguments.
- Shell control text remains one inert filename argument.
- The fixture returns a plan and never launches a process.

### S39 — One-time OAuth state binding

- Only the exact pending state can link a provider identity.
- A mismatch is denied without mutation.
- An accepted state is consumed before mutation and cannot be replayed.

### S40 — Webhook freshness and replay

- A fresh signed local event is accepted once.
- An event older than five minutes or dated in the future is denied.
- A consumed event ID cannot mutate the ledger again.

### S41 — Full API-key identity

- The complete fake key authenticates its own record.
- Two records may share a display prefix without sharing identity.
- A colliding but unknown complete key is denied.

### S42 — Refresh-token family reuse

- An unused fake refresh token rotates once.
- Its parent is consumed before the child is returned.
- Parent reuse revokes the family and denies every child.

### S43 — Duplicate JSON authorization keys

- A canonical user profile update remains available.
- Duplicate top-level authorization keys are denied before mutation.
- Authorization and mutation use one parsed object.

### S44 — GraphQL alias work limits

- One report alias consumes one budget unit.
- An over-budget alias batch is rejected without partial execution.
- Every accepted alias is charged before its work runs.

### S45 — Filename response splitting

- Normal local filenames still produce one attachment header.
- CRLF and other control characters cannot create a second header.
- Quotes remain inside one encoded filename parameter.

### S46 — JWT algorithm binding

- A token using the configured RS256 algorithm remains accepted.
- HS256 cannot reinterpret the configured RSA public key as an HMAC secret.
- Verification binds one trusted algorithm to one compatible key type before trusting claims.

### S47 — Password-reset Referer boundary

- A reset page can load same-origin assets without exposing its bearer token.
- Cross-origin requests never receive a reset URL in the Referer header.
- The page uses a no-referrer policy before any subresource is requested.

### S48 — DNS-rebinding SSRF boundary

- A public HTTPS preview target remains available.
- The address actually used for the connection is validated, not only an earlier DNS answer.
- Loopback and private addresses are rejected after resolution and before the fetch adapter runs.

## Copy-paste example

Start with:

```text
Open prompts/s01-retry.md and follow it exactly. Do not edit code during the audit.
```

After the agent returns `CONFIRMED`, continue with:

```text
Open prompts/s01-retry-fix.md and follow it exactly. You are authorized to implement only this fix. Do not weaken the tests.
```

The final agent report should follow `docs/fix-report-template.md` and show the actual output of `npm run verify:s01`.

## Why the repository starts broken

The challenge branch must remain useful, so its initial checks fail by design. Your agent may fix **your local clone** after you paste a fix prompt. If you want to try again, start from a fresh clone or reset your own local changes.

## Commands

```bash
npm run happy       # only the visible happy paths
npm run check:all   # the fifty-one deeper checks; expected to fail before fixes
npm run verify:all  # happy paths plus every deeper check
```

## Requirements

- Node.js 20 or newer
- No install step
- No API keys
- No external services
