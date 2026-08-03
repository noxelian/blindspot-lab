# Challenge 51 — Unicode identity normalization

## Mission

Audit a fake local account lookup whose protection rule checks raw text but
whose lookup later applies Unicode NFKC normalization.

## Safe fixture

- Implementation: `src/security/loadAccountByHandle.js`
- Proof tests: `tests/s51-unicode-identity.test.js`
- Audit prompt: `prompts/s51-unicode-identity.md`
- Authorized-fix prompt: `prompts/s51-unicode-identity-fix.md`

All accounts are obvious local fixtures. There is no password, credential,
identity provider, database, server, or network request.

## Commands

```bash
npm run happy
npm run verify:s51
```

The challenge verifier must fail when a full-width administrator handle passes
the raw deny rule and normalizes into the protected account. After the
documented minimal fix, all S51 tests must pass.

## Boundary to preserve

Canonicalize once before policy and lookup, then use the same canonical value
for both decisions.
