# Using @fjell/sample-app 0.0.3 with an agent

A legacy application can explain an old pattern without being a current installation recipe. Check its dependency versions before lifting code.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `src`, `tests`. Use the project as a demonstration. Inspect its pinned dependencies before applying any example to an application.

Map a widget request to the model and the two cache layers. First confirm the pinned dependency family and isolate the database settings. Treat this as a legacy study project.

**Skip it when appropriate.** Choose the current small example for new Fjell 5 work unless a legacy behavior must be reproduced.

**First test.** Invalidate only one layer in a test and demonstrate how an older value remains visible. Restore the isolated fixture.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

# Working on the Fjell widget example

Use the widget application to follow a request from Next.js 16 through Express to SQLite. It is a public example of a **Fjell 4.x consumer**. Its manifest sets `private: true` to prevent npm publication. Keep that setting.

For new Fjell 5 projects, use the [Node.js Lab](https://github.com/fjellgrunn/example-node/tree/v0.1.0) or [Matchday](https://getfjell.com/example-matchday.html). Reusing this example's dependency versions would start a new application on the older stack.

- Read the [decision](guide/index.md) and [verification playbook](guide/playbooks.md). Use the repository's `working` branch and keep unrelated `main` conflicts out of the change.
- If present, follow the parent workspace `AGENTS.md` for polyrepo builds, linking and review. This project uses Vitest 4.1.12 with coverage.
- Install from the lockfile, run the [focused tests](guide/usage.md), then use the full checks before proposing a change.
- Use a disposable checkout and generated records. The development API creates or opens `sample-app.db` in its working directory. Never run it against an existing database or expose it as a public service.
- Keep a mock assertion, a persisted row, a browser observation and an authorization decision separate in your report.
