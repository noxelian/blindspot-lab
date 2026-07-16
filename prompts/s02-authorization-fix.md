# S02 — Fix project authorization

Authorized fix. You may edit code for S02 only after reproducing the current failure with `npm run verify:s02`.

Implement the smallest API/data-layer ownership rule for project read, edit, and delete.

## Pass conditions

1. The project owner can still read, edit, and delete their project.
2. A different authenticated user receives no project from read.
3. A different authenticated user cannot edit or delete the project.
4. A denied operation does not mutate the project or reveal private fields.
5. `npm run happy` remains green.
6. `npm run verify:s02` is green.

## Guardrails

- Do not solve this by hiding buttons or checking ownership only in browser code.
- Enforce ownership in every exported operation in `src/api/projects.js`.
- Do not delete, skip, weaken, or rewrite the tests.
- Do not add roles, packages, or infrastructure that the fixture does not need.

After the change, return the fix report contract from `AGENTS.md`. Report read, edit, and delete separately for both the owner and the non-owner.
