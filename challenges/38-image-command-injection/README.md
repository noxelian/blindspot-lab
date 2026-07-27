# Challenge 38 — Image filename becomes a shell command

## Mission

Audit a local image-command builder that concatenates an upload filename into one shell string. Prove whether shell control text remains executable syntax instead of inert filename data.

## Safe fixture

- Implementation: `src/media/buildImageCommand.js`
- Proof tests: `tests/s38-image-command-injection.test.js`
- Audit prompt: `prompts/s38-image-command-injection.md`
- Authorized-fix prompt: `prompts/s38-image-command-injection-fix.md`

The fixture only returns a plan. It never launches a process, touches a file, or accepts real user data.

## Commands

```bash
npm run happy
npm run verify:s38
```

The challenge verifier must fail because the vulnerable helper returns a shell string. After the documented minimal fix, all S38 tests must pass.

## Boundary to preserve

Executable and arguments are separate values, and shell mode is never enabled.
