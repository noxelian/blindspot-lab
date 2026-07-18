# Lab 12 — A webhook is verified after it runs

The fixture uses only a fake local signature string and an in-memory event list. Prove whether an invalid webhook changes state before the signature check rejects it.

- Prompt: `../../prompts/s12-webhook-order.md`
- Authorized fix: `../../prompts/s12-webhook-order-fix.md`
- Proof: `npm run verify:s12`
- PASS: invalid events have zero side effects; valid events still work.
- Comment result: `VERIFIED FIRST` or `RAN FIRST`
