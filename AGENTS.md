# Working on the Fjell widget example

Use the widget application to follow a request from Next.js 16 through Express to SQLite. It is a public example of a **Fjell 4.x consumer**. Its manifest sets `private: true` to prevent npm publication. Keep that setting.

For new Fjell 5 projects, use the [Node.js Lab](https://github.com/fjellgrunn/example-node/tree/v0.1.0) or [Matchday](https://getfjell.com/example-matchday.html). Reusing this example's dependency versions would start a new application on the older stack.

- Read the [decision](guide/index.md) and [verification playbook](guide/playbooks.md). Use the repository's `working` branch and keep unrelated `main` conflicts out of the change.
- If present, follow the parent workspace `AGENTS.md` for polyrepo builds, linking and review. This project uses Vitest 4.1.12 with coverage.
- Install from the lockfile, run the [focused tests](guide/usage.md), then use the full checks before proposing a change.
- Use a disposable checkout and generated records. The development API creates or opens `sample-app.db` in its working directory. Never run it against an existing database or expose it as a public service.
- Keep a mock assertion, a persisted row, a browser observation and an authorization decision separate in your report.
