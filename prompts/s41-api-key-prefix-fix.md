# S41 — Fix API-key prefix authentication

Authorized fix. You may edit code for S41 only after reproducing the current failure with `npm run verify:s41`.

Treat the prefix as display-only metadata. Compare the complete presented fake key to each record's complete key and return no identity when there is no exact match.

## Pass conditions

1. The exact victim key authenticates the victim.
2. The exact attacker key authenticates the attacker despite a colliding prefix.
3. An unknown full key is denied.
4. The prefix alone never authenticates.
5. `npm run happy` and `npm run verify:s41` are green.

## Guardrails

- Do not add packages, hashing services, databases, credentials, logs, or network calls.
- Keep all key strings obviously fake and local.
- Do not weaken the ownership assertions.
