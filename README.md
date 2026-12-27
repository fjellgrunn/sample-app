# Fjell 4 widget application

This TypeScript example stores widget records in SQLite through Sequelize. Express exposes an HTTP API. A Next.js client uses React providers and IndexedDB to cache records and query results.

Use this repository to maintain a **Fjell 4** application or examine an existing cache integration. The application is a private npm project distributed as source. For a new Fjell 5 project, start with the [Node.js examples](https://getfjell.com/example-node.html#standalone). Each example lists its own package versions.

[Setup](SETUP_INSTRUCTIONS.md) · [Cache queries](TWO_LAYER_CACHE_DEMO.md) · [Contained records](docs/CITEMQUERY_DEMO.md) · [Verification](guide/playbooks.md) · [Agent guide](AGENTS.md)

## Getting started

Use Node.js 22 or 24 with npm 11 and support for the native SQLite driver. Start in a fresh, isolated development directory. Use synthetic data only. The development servers can listen on network interfaces, the API allows cross-origin requests and debug logging is enabled. Keep the ports private.

~~~sh
git clone --branch working https://github.com/fjellgrunn/sample-app.git
cd sample-app
npm ci
~~~

Run two client suites before starting any server.

~~~sh
node node_modules/vitest/vitest.mjs run tests/client/api/WidgetAPI.test.ts tests/client/cache/WidgetCache.test.tsx
~~~

Expect 63 checks of the client and cache wiring. These tests use controlled inputs. To exercise SQLite and the browser, run the following command from the same checkout.

~~~sh
npm run dev:all
~~~

Open [Queries](http://localhost:3000/cache-demo) and choose **Get all widgets**, then **Get active widgets**. A newly seeded database has 11 widgets, 10 active. Expand **View records** to compare the IDs. Check [the server summary](http://localhost:3001/api/widgets/summary) independently.

## Data model

| Record | Identity | Relationship |
| --- | --- | --- |
| [WidgetType](src/model/WidgetType.ts) | Primary key | A type can be used by several widgets. |
| [Widget](src/model/Widget.ts) | Primary key | `widgetTypeId` identifies a separate type. |
| [WidgetComponent](src/model/WidgetComponent.ts) | Component key with a widget location | Include the parent widget when reading or caching a component. |

The [create hook](src/lib/WidgetLib.ts) trims a widget name and defaults `isActive` to true. Validation requires a name and an existing active type. A missing name must leave the row count unchanged.

## Architecture

| Layer | Source | Operation |
| --- | --- | --- |
| Next.js | [Routes](src/app) and [query view](src/client/components/CacheDemo.tsx) | Render the controls, selected records and measured duration. |
| React | [Providers](src/client/providers) and [cache](src/client/cache) | Read a query through an adapter and store browser data in IndexedDB. |
| HTTP | [Client](src/client/api/WidgetAPI.ts) and [routes](src/routes/index.ts) | Map an operation to a request under `/api`. |
| SQLite | [Libraries](src/lib) and [database](src/database/database.ts) | Validate the write, persist it and query the stored rows. |

## API endpoints

The Next.js UI runs on port 3000 and Express on 3001. Query the two services separately.

~~~sh
curl -fsS http://localhost:3001/api/health
curl -fsS http://localhost:3001/health/database
curl -fsS http://localhost:3001/api/widgets/summary
~~~

The first response checks Express. The second checks SQLite. In the third response compare `data.total`, `data.active` and `data.inactive`. Use [the verification steps](SETUP_INSTRUCTIONS.md) to check the underlying table.

## Development

Stop both processes with Ctrl+C. The API opens `sample-app.db` in the working directory. Restarting can reuse your data and the browser may retain IndexedDB. Use a separate checkout and browser profile for a fresh example.

~~~sh
npm run lint
npm run type-check
npm run build
npm test
~~~

[Trace a write](guide/integration.md) · [Service tests](tests/index.test.ts) · [Query tests](tests/client/components/CacheDemo.test.tsx) · [Checks and limits](CERTIFICATION_IMPLEMENTATION_COMPLETE.md)
