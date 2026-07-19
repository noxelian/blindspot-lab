# S14 — Fix image upload content validation

Authorized fix. You may edit code for S14 only after reproducing the current failure with `npm run verify:s14`.

Implement the smallest change that requires both a `.png` filename and the PNG byte signature before acceptance.

## Pass conditions

1. Valid PNG bytes with a PNG filename are accepted.
2. HTML bytes renamed to `.png` are rejected.
3. A non-PNG filename is rejected.
4. The fixture never writes or executes uploaded bytes.
5. `npm run happy` and `npm run verify:s14` are green.

## Guardrails

- Do not add a parser, package, browser, or network call.
- Do not weaken assertions.
- Keep all payloads obviously fake and local.

After the change, return the fix report contract from `AGENTS.md`.
