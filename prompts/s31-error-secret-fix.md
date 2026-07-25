# S31 — Fix secret exposure in error responses

Authorized fix. You may edit code for S31 only after reproducing the current failure with `npm run verify:s31`.

Return only the stable error status, code, and safe message. Do not serialize the supplied environment object or copy any of its values.

## Pass conditions

1. Ordinary errors keep status `500`, code `INTERNAL_ERROR`, and the safe message.
2. The fake environment token never appears in the serialized client response.
3. `npm run happy` and `npm run verify:s31` are green.

## Guardrails

- Do not add packages, environment reads, network calls, logging, or real secrets.
- Do not weaken the serialization assertion.

After the change, return the fix report contract from `AGENTS.md`.
