# Lab 10 — A failed update still changed data

The fixture validates a multi-field update after mutating the shared profile. Prove whether a rejected role can still leave the display name changed.

- Prompt: `../../prompts/s10-atomic-update.md`
- Authorized fix: `../../prompts/s10-atomic-update-fix.md`
- Proof: `npm run verify:s10`
- PASS: valid updates commit both fields; rejected updates commit neither.
- Comment result: `ATOMIC` or `PARTIAL`
