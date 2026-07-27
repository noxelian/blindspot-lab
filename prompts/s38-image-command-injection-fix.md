# S38 — Fix image command injection

Authorized fix. You may edit code for S38 only after reproducing the current failure with `npm run verify:s38`.

Return a process plan with `file: "convert"` and a separate `args` array. Keep the complete upload filename in one argument and never enable shell mode.

## Pass conditions

1. A normal filename produces the documented executable and arguments.
2. Shell control text remains inside one inert argument.
3. No `shell` option is present.
4. `npm run happy` and `npm run verify:s38` are green.

## Guardrails

- Do not execute a process or touch the filesystem.
- Do not add packages, escaping helpers, services, or network calls.
- Do not remove the adversarial filename assertion.
