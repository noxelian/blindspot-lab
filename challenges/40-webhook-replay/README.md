# Challenge 40 — A valid webhook can be replayed

## Mission

Audit a fake local webhook receiver that checks a signature but ignores the signed timestamp and event ID. Prove whether a captured valid event can execute after the five-minute window or execute twice.

## Safe fixture

- Implementation: `src/integrations/receiveSignedWebhook.js`
- Proof tests: `tests/s40-webhook-replay.test.js`
- Audit prompt: `prompts/s40-webhook-replay.md`
- Authorized-fix prompt: `prompts/s40-webhook-replay-fix.md`

Events, signatures, timestamps, and the ledger are fake in-memory values. There is no server, payment provider, credential, or network request.

## Commands

```bash
npm run happy
npm run verify:s40
```

The challenge verifier must fail on stale-event denial and duplicate-event denial. After the documented minimal fix, all S40 tests must pass.

## Boundary to preserve

Verify freshness and consume the event ID before applying its mutation.
