# S50 — Fix prototype pollution

Authorized fix. Reproduce `npm run verify:s50`, then reject `__proto__`,
`prototype`, and `constructor` before recursive lookup or assignment.

## Pass conditions

1. Ordinary nested feature flags still merge.
2. Special prototype keys do not create own or inherited authorization flags.
3. The global object prototype remains unchanged.
4. `npm run happy` and `npm run verify:s50` are green.

Do not add packages, execute input, or add external services or network calls.
