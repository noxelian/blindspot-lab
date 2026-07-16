# S03 — Fix draft persistence

Authorized fix. You may edit code for S03 only after reproducing the current failure with `npm run verify:s03`.

Implement the smallest write/read path that stores drafts in `database.drafts` and allows a fresh browser session to load the draft for the supplied user-scoped key.

## Pass conditions

1. A successful save writes the text to `database.drafts` under the correct `userId`.
2. A fresh browser session can load the saved draft from the database.
3. Different user IDs write and load distinct entries; this fixture does not claim to prove authentication or authorization.
4. Browser memory may cache a draft, but it is not the only source of truth.
5. The success response is returned only after the database write completes.
6. `npm run happy` remains green.
7. `npm run verify:s03` is green.

## Guardrails

- Do not use global state, a real database, packages, files, network calls, or credentials.
- Keep the fake in-memory `database.drafts` map as the durable boundary for this local fixture.
- Do not delete, skip, weaken, or rewrite the tests.
- Update function inputs only when the data path needs them, and update legitimate call sites consistently.

After the change, return the fix report contract from `AGENTS.md`. Show the stored database value and the value loaded from a fresh browser session.
