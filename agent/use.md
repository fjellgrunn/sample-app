# Legacy application in TypeScript · @fjell/sample-app 0.0.3

A legacy application can explain an old pattern without being a current installation recipe. Check its dependency versions before lifting code.

## Check the fit

Choose the current small example for new Fjell 5 work unless a legacy behavior must be reproduced.

Confirm every copied call against the current consumer. The dependency set and application framework may predate current releases.

## Locate the implementation

Start at the root of the checked-out project. Match its revision to the consuming lockfile or the example's edition. The expected entry in the distributed project is `AGENTS.md`. If an older artifact has no guide, compare the version and revision with the [reference checkout](https://github.com/fjellgrunn/sample-app/tree/3435334f08461a850ea8675f50e13d6c22269cb7). Use the matching guide as an external reference.

Use the project as a demonstration. Inspect its pinned dependencies before applying any example to an application.

## Start with the public surface

`src`, `tests`

Map a widget request to the model and the two cache layers. First confirm the pinned dependency family and isolate the database settings. Treat this as a legacy study project.

Find the relevant definitions in [the source map](api.md). Inspect [the source example or test](https://github.com/fjellgrunn/sample-app/blob/3435334f08461a850ea8675f50e13d6c22269cb7/tests/index.test.ts) for concrete argument shapes. Confirm imports with the package's own exports. Avoid paths inside an implementation just because an example can reach them from its source checkout.

## Ask for a bounded change

Trace one widget from model through route to rendered state and identify both cache layers. Work on disposable fixtures only.

Keep application policy separate from what a library demonstrates. A changed value is observable after both relevant caches are invalidated and a new read completes. Confirm the counterexample in [the verification guide](verify.md) before enabling the change.

## Give the agent a starting point

In a project-aware coding tool such as Claude Code, point to the exact installed directory. In ChatGPT, share the contract file, public declarations or cited test, and a small synthetic input. Omit customer data and credentials. Without a runner, ask for a test and label its result as predicted.

> Read the installed @fjell/sample-app manifest and FJELL_AGENT.json or the attached copies. State the revision and one reason to skip this dependency. Trace one widget from model through route to rendered state and identify both cache layers. Work on disposable fixtures only. First propose a failing check. Invalidate only one layer in a test and demonstrate how an older value remains visible. Restore the isolated fixture. Use only synthetic data. Ask before any external write or new service. Separate predictions from tests you actually ran. Give the legacy version, the source location and an equivalent test against the chosen target stack.

[Read the machine contract](../FJELL_AGENT.json) · [Open the workflow](SKILL.md)
