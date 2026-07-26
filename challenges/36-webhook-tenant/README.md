# Challenge 36 — Verified webhook mutates the wrong tenant

## Mission

Audit a local webhook handler that verifies a fake signature but lets the route select the tenant to mutate. Prove whether an event bound to Tenant A can change Tenant B.

## Safe fixture

- Implementation: `src/integrations/applyTenantWebhook.js`
- Proof tests: `tests/s36-webhook-tenant.test.js`
- Audit prompt: `prompts/s36-webhook-tenant.md`
- Authorized-fix prompt: `prompts/s36-webhook-tenant-fix.md`

Tenants, plans, events, and signatures are fake in-memory values. The lab uses no server, network, billing system, or external service.

## Commands

```bash
npm run happy
npm run verify:s36
```

The challenge verifier must fail on `a verified event cannot mutate another route tenant`. After the documented minimal fix, all S36 tests must pass.

## Boundary to preserve

The tenant bound into the verified event is the only tenant that may change.
