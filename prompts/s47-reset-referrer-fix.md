# S47 — Fix password-reset Referer leakage

Authorized fix. Reproduce `npm run verify:s47`, then set the reset page policy
to `no-referrer` and omit the Referer from the simulated third-party request.

## Pass conditions

1. The local reset form still loads.
2. The reset token never reaches analytics.
3. The policy is exactly `no-referrer`.
4. `npm run happy` and `npm run verify:s47` are green.

Do not add packages, browsers, accounts, servers, analytics, or network calls.
