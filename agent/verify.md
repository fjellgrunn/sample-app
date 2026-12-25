# Verify @fjell/sample-app 0.0.3

## Reproduce from source

[Baseline 0.0.3 at 3435334f0846](https://github.com/fjellgrunn/sample-app/tree/3435334f08461a850ea8675f50e13d6c22269cb7) · [Evidence file](https://github.com/fjellgrunn/sample-app/blob/3435334f08461a850ea8675f50e13d6c22269cb7/tests/index.test.ts)

Run source checks only from a clean, trusted checkout. An installed package may omit the test suite. Read the test file, fixtures, hooks and service requirements before running any commands. Installation may download dependencies and execute project build steps.

Inspect the archived dependency family and test fixtures first. Review the local database setup with the project owner before running any scripts.

## Test the consumer separately

The following is a proposed application exercise. The linked source check covers one part of the problem. It cannot certify the consuming application.

1. Trace one widget from model through route to rendered state and identify both cache layers. Work on disposable fixtures only.
2. **Observe success.** A changed value is observable after both relevant caches are invalidated and a new read completes.
3. **Break one assumption.** Invalidate only one layer in a test and demonstrate how an older value remains visible. Restore the isolated fixture.
4. **Check the boundary.** Confirm every copied call against the current consumer. The dependency set and application framework may predate current releases.

Start with an assertion that fails for the intended reason. A missing tool, permission failure or skipped case cannot serve as that failure. Restore the correct implementation, repeat both checks and keep the failing fixture in the suite.

## Handoff

Give the legacy version, the source location and an equivalent test against the chosen target stack.

Record the revision, runtime, command, exit status and skipped services. Separate the observed baseline, the observed application result and what remains unverified. Stop when the version or surface differs from the one reviewed. Request an updated source reference before proceeding.

[Integration](use.md) · [Machine contract](../FJELL_AGENT.json)
