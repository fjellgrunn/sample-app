# Widget application playbook

Use the widget application to follow a request from Next.js 16 through Express to SQLite. It is a public example of a **Fjell 4.x consumer**. Its manifest sets `private: true` to prevent npm publication. Keep that setting.

For new Fjell 5 projects, use the [Node.js Lab](https://github.com/fjellgrunn/example-node/tree/v0.1.0) or [Matchday](https://getfjell.com/example-matchday.html). Reusing this example's dependency versions would start a new application on the older stack.

## Confirm the starting point

Start with the [client checks](usage.md) in an isolated checkout. Use synthetic widgets. The development app includes debug logging. Keep the example bound to a private environment.

~~~sh
npm run lint
npm run type-check
npm run build
npm test
npm audit
npm audit --omit=dev
~~~

Report the Node version, package lock, passed and skipped test counts and observed audit results. Run [the service tests](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/tests/index.test.ts) to check that valid nested data including zero survives a read, an invalid create leaves the count unchanged and shutdown releases the listener.

## Exercise the UI separately

1. Start the existing demo only in a disposable environment. Open a list and a filtered view containing the same test widget.
2. Rename it in the first view. Record the API response and compare the key with a fresh read.
3. Revisit the filtered result and reload. Verify the old name disappears. Repeat with a rejected edit and check the saved name survives.
4. Record which calls used a controlled double, which read SQLite and which ran in a browser. Keep the separate [Fjell 5 examples](https://github.com/fjellgrunn/example-node/tree/v0.1.0) out of the Fjell 4 dependency graph.
