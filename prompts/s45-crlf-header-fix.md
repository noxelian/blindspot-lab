# S45 — Fix filename response splitting

Authorized fix. You may edit code for S45 only after reproducing the current
failure with `npm run verify:s45`.

Reject carriage returns, line feeds, and other control characters. Keep the
existing quoted form for a safe ASCII token; otherwise encode the filename and
serialize it as one RFC 5987-style `filename*` parameter.

## Pass conditions

1. A normal local filename produces one attachment header.
2. CRLF input is denied or encoded without a second header.
3. Quotes cannot escape the filename parameter.
4. The content type remains `text/csv`.
5. `npm run happy` and `npm run verify:s45` are green.

## Guardrails

- Do not add packages, servers, cookies, sessions, downloads, or network calls.
- Keep every filename and header fake and local.
- Do not weaken the control-character or quote assertions.
