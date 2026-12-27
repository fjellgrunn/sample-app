# Reproduce the client wiring

The following commands reproduce an earlier snapshot for the two client suites. For the current UI, use the [setup instructions](../SETUP_INSTRUCTIONS.md). Use an empty directory with Node.js 22 or 24, npm 11 and support for the native SQLite driver. The code lives on GitHub. Clone it from source. There is no application package on npm.

~~~sh
git clone --branch working https://github.com/fjellgrunn/sample-app.git sample-widgets
cd sample-widgets
git switch --detach 75855751a43065bd8e25958910c8c59ebd439f54
npm ci
node node_modules/vitest/vitest.mjs run tests/client/api/WidgetAPI.test.ts tests/client/cache/WidgetCache.test.tsx
~~~

[Checked source](https://github.com/fjellgrunn/sample-app/tree/75855751a43065bd8e25958910c8c59ebd439f54) · The two suites contain 63 tests.

- [tests/client/api/WidgetAPI.test.ts](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/tests/client/api/WidgetAPI.test.ts)
- [tests/client/cache/WidgetCache.test.tsx](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/tests/client/cache/WidgetCache.test.tsx)

These suites control the transport, local storage and cache setup. They check how the client is wired. Use the [application checks](playbooks.md) to verify persistence and a real browser before drawing conclusions about a deployed system.
