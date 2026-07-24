# S28 — Fix secret exposure in image layers

Authorized fix. You may edit code for S28 only after reproducing the current failure with `npm run verify:s28`.

Exclude `.env` before any context file becomes an image layer. Do not copy and delete the secret in separate steps.

## Pass conditions

1. Normal application files remain in the final image.
2. `.env` is absent from the final filesystem.
3. `.env` never appears in any historical layer.
4. `npm run happy` and `npm run verify:s28` are green.

## Guardrails

- Do not add Docker, packages, filesystem reads, network calls, or real secrets.
- Keep the fake token local and deterministic.
- Do not weaken the layer-history assertion.

After the change, return the fix report contract from `AGENTS.md`.
