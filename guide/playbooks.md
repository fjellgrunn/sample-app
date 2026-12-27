# Verify the widget application

Use a fresh checkout of the [Fjell 4 example](../README.md). Keep its dependency graph separate from a new application.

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

## Check the browser and storage separately

1. Follow the [setup instructions](../SETUP_INSTRUCTIONS.md). Compare a read-only count in SQLite with the HTTP response.
2. Compare the ID sets for two types on [the query page](../TWO_LAYER_CACHE_DEMO.md). Observe the request and returned keys for each.
3. Use the widget list’s **Refresh** control. Inspect the query invalidation separately from the data returned on the next read.
4. In the [service tests](../tests/index.test.ts), compare a valid create with one missing the name. Report which observations came from a mock, SQLite or a browser.
