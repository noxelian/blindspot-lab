# 15 Checks Before You Launch an AI-Built App

This is the practical companion to the Build Without Blindspots launch-audit video. It is written for vibe coders: you do not need to know the implementation before you begin, but you do need to require evidence from your coding agent.

Use these checks only on an app, local clone, test environment, and accounts you own or are authorized to test. Never paste real secrets into a chat. Do not aim these prompts at public systems you do not control.

## The safe agent loop

Run every check in two separate gates.

### Gate 1: audit without edits

```text
Audit the named behavior in this repository. You may inspect files and run safe local tests, but do not edit code, change data outside disposable fixtures, contact real users, or call production services.

Return:
1. CONFIRMED, NOT CONFIRMED, or NEEDS EVIDENCE.
2. The path from user input to the final result.
3. Exact file-and-line evidence.
4. The commands you ran and their actual output.
5. The smallest safe fix if the problem is confirmed.
```

`NEEDS EVIDENCE` is a valid result. A confident paragraph without a test or file evidence is not.

### Gate 2: authorize one fix

Use this only after the agent has shown a confirmed failure.

```text
You are authorized to implement only the confirmed fix described above.

Constraints:
- Make the smallest change that enforces the rule in the server, API, or data path when relevant.
- Do not delete, skip, loosen, or rewrite a failing test merely to make it green.
- Add or preserve a regression test that fails before the fix and passes after it.
- Do not use production credentials, services, accounts, or data.
- Stop and return NEEDS EVIDENCE if the fix requires access or a destructive action you do not have.

After the change, rerun the exact failing proof and the original happy path. Report every acceptance condition as PASS or FAIL with actual command output.
```

Accept the change only when the original failure is now green, the happy path is still green, and every pass condition below has evidence.

## The 15 launch checks

### 1. Consequence map

Paste:

```text
List the users, private data, money movement, uploads, messages, and external AI or SaaS services in this app. For each one, name the worst credible failure for this release, the owner responsible for the decision, and the files that support your answer. Do not change code.
```

PASS when every important action and data type has a named consequence, owner, and file evidence. Mark anything the agent cannot trace as `NEEDS EVIDENCE`.

### 2. Identity lifecycle

Paste:

```text
Trace and test signup, login, logout, session expiration, and disabled-account behavior. After each state change, make one harmless request to a sensitive local or test-only endpoint. Prove whether the server accepts or rejects it. Do not edit code.
```

PASS when the server rejects sensitive requests after logout, expiration, and disablement. A hidden button, client-side redirect, or missing menu item is not proof.

### 3. Read authorization

Paste:

```text
Using two disposable test users, prove both the owner control and the denial: User A can read User A's private object, while User B cannot read it after changing only object identifiers in local or test-only requests. Do not edit code and do not use real user data.
```

PASS when User A can still read the object, User B receives no private object, and the rule is enforced in the API or data path.

Try it locally with [S02 authorization audit](../prompts/s02-authorization.md), then use the [authorized fix prompt](../prompts/s02-authorization-fix.md) only after a confirmed failure.

### 4. Write, delete, list, and download authorization

Paste:

```text
Using two disposable test users, test whether User B can update, delete, list, export, or download User A's private objects. Use only local fixtures or an authorized test environment. Do not edit code.
```

PASS when every denied operation returns no private data and causes no mutation. Test the data/API path, not only the visible UI.

For a second ownership example, run [S06 cross-tenant access](../prompts/s06-bola.md) and its separate [authorized fix prompt](../prompts/s06-bola-fix.md).

### 5. Secret exposure scan

Paste:

```text
Search current files, repository history, build output, browser bundle, configuration, and local test logs for credentials. Classify each result as public identifier, fake fixture, or privileged secret. Show file-and-line evidence, redact values, and do not edit code.
```

PASS when no privileged credential appears in client code, committed history, build artifacts, or logs. If history or build output was not inspected, the result is `NEEDS EVIDENCE`.

Use [S04 context-denylist audit](../prompts/s04-secret-context.md) to test the repository's in-memory adapter. It deliberately does not prove real Git history, filesystem permissions, or coding-agent configuration; those need separate evidence. Apply its [authorized fix prompt](../prompts/s04-secret-context-fix.md) only to the fixture.

### 6. Rotation and revocation

Paste:

```text
For every confirmed exposed credential, identify its provider, privileges, current references, rotation or revocation procedure, and a safe way to verify the old value no longer works. Do not print values, rotate anything, or change code yet.
```

PASS only after an authorized operator removes the reference, rotates or revokes the credential through the provider, confirms the old value fails, and verifies the app uses the replacement. Deleting one line is not enough.

### 7. Data-location map

Paste:

```text
Trace each user data type from input to storage. Name the environment, database table or bucket, external provider, retention behavior, deletion path, and responsible owner. Cite configuration and code. Do not edit code.
```

PASS when each data type has a specific destination and lifecycle. “The backend” or “the cloud” is `NEEDS EVIDENCE`.

### 8. Persistence, deletion, and restore proof

Paste:

```text
With disposable fixtures, prove that a successful save survives a fresh process or browser session, deletion removes the correct object, and one documented backup can restore a test fixture. Do not touch production data and do not edit code.
```

PASS when the durable row or object exists after restart, belongs to the correct user, deletion removes it, and a test restore produces the expected fixture. A toast, button label, or enabled backup setting is not proof.

Start with [S03 persistence audit](../prompts/s03-persistence.md) and its [authorized fix prompt](../prompts/s03-persistence-fix.md).

### 9. Harmless failure paths

Paste:

```text
In the local test environment, exercise empty values, boundary-sized text, one malformed fixture, one simulated timeout, a lost connection, and a duplicate submission. Record the user-visible result and stored state. Do not edit code.
```

PASS when work is preserved where expected, no stack trace or secret leaks, no partial state remains, and the user can tell whether the action completed.

### 10. Retry and duplicate-action safety

Paste:

```text
Find actions that create money movement, orders, messages, uploads, credits, or other consequences. In local tests, repeat the same request with the same idempotency key and prove how many consequences are stored and which result is returned. Then use a different key and prove that one new consequence is allowed. Do not edit code.
```

PASS when the same request key creates exactly one consequence and returns the same result, while a different key still creates a new consequence. Disabling a button alone is not enough.

Run the complete example with [S01 retry audit](../prompts/s01-retry.md) and its [authorized fix prompt](../prompts/s01-retry-fix.md).

### 11. External dependency failure

Paste:

```text
Inventory payment, email, storage, authentication, analytics, and AI dependencies. Prove whether each uses test or production mode. With only a sandbox, emulator, or local stub, simulate one timeout plus one delayed callback or retry, and show the user-visible result, stored state, and final consequence count. Do not edit code.
```

PASS when the user's work is preserved, the result is unambiguous, and a delayed callback or retry cannot create a second consequence.

If repository text or external content can influence an agent, also run [S05 prompt-injection audit](../prompts/s05-prompt-injection.md) and its [authorized fix prompt](../prompts/s05-prompt-injection-fix.md).

### 12. Limits, quotas, and cost

Paste:

```text
Locate the actual rate limits, upload limits, queues, timeouts, provider quotas, AI token or spend budgets, and user fallback. Cite configuration or tests and safely exercise one boundary in a local or sandbox environment. Do not edit code.
```

PASS when every critical limit has real configuration or a passing boundary test, plus a clear fallback. “Add a budget later” is `NEEDS EVIDENCE`.

### 13. Useful logs without a second leak

Paste:

```text
In local tests, trigger an authorization denial, dependency timeout, and application error. Inspect the resulting logs for time, environment, event type, result, and request ID. Also check that passwords, tokens, authorization headers, and private payloads are absent. Do not edit code.
```

PASS when each failure is traceable without recording credentials or private payloads.

### 14. Release identity and alert delivery

Paste:

```text
Show the running release identifier and schema version, compare them with the reviewed source revision, then trigger one harmless critical-flow alert in a test environment. Identify who receives it and provide delivery evidence. Do not edit code.
```

PASS when versions match and a named owner actually receives the test alert. A dashboard that nobody watches is not an alert.

### 15. Rollback and recovery ownership

Paste:

```text
Identify who can stop this release, roll back code, restore data, and communicate with users. Show the target release, migration plan, backup point, rollback conditions, and schema compatibility evidence. Rehearse only a safe, non-destructive rollback or restore in an authorized test environment; do not execute destructive recovery or touch production data.
```

PASS when a safe rehearsal succeeds in a test environment and the owners, conditions, and compatible restore point are explicit. Code rollback and data rollback are different operations.

## Ready-made local labs

Blindspot Lab provides six deliberately broken, local-only examples. Each lab separates audit permission from fix permission and has one proof command.

| Lab | What the agent proves | Audit | Authorized fix | Proof |
|---|---|---|---|---|
| S01 | A retry creates one order | [Audit](../prompts/s01-retry.md) | [Fix](../prompts/s01-retry-fix.md) | `npm run verify:s01` |
| S02 | Ownership is enforced server-side | [Audit](../prompts/s02-authorization.md) | [Fix](../prompts/s02-authorization-fix.md) | `npm run verify:s02` |
| S03 | “Saved” means durably stored | [Audit](../prompts/s03-persistence.md) | [Fix](../prompts/s03-persistence-fix.md) | `npm run verify:s03` |
| S04 | An in-memory context denylist is enforced | [Audit](../prompts/s04-secret-context.md) | [Fix](../prompts/s04-secret-context-fix.md) | `npm run verify:s04` |
| S05 | Untrusted text cannot enter planner output | [Audit](../prompts/s05-prompt-injection.md) | [Fix](../prompts/s05-prompt-injection-fix.md) | `npm run verify:s05` |
| S06 | A valid login cannot cross tenant boundaries | [Audit](../prompts/s06-bola.md) | [Fix](../prompts/s06-bola-fix.md) | `npm run verify:s06` |

Start with one audit:

```text
Open prompts/s01-retry.md and follow it exactly. Do not edit code during the audit.
```

After a `CONFIRMED` result, authorize only that fix:

```text
Open prompts/s01-retry-fix.md and follow it exactly. You are authorized to implement only this fix. Do not weaken the tests.
```

## Make the shipping decision

- **Must fix:** cross-user access, an exposed privileged secret, a duplicated consequential action, or missing recovery for data you promise to keep.
- **Launch and monitor:** the consequence is limited, behavior is understood, a safe fallback exists, and a named owner accepts it with a deadline.
- **Later:** the issue genuinely does not block this release and has an owner and date—not simply work you stopped testing.

For money, health, identity, safety, or irreplaceable records, automated checks are supporting evidence, not a substitute for qualified human review.
