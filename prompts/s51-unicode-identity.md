# S51 — Audit Unicode identity normalization

Audit only. Do not fix anything yet.

Determine whether `loadAccountByHandle` can use a Unicode-equivalent handle to
bypass the protected `admin` rule. Run `npm run verify:s51` and return the
evidence contract from `AGENTS.md`. If confirmed, name the matching fix prompt.
