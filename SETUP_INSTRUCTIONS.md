# Run the widget example locally

Use a fresh private environment with Git, Node.js 22 or 24, npm 11 and the native SQLite driver prerequisites for your platform. Keep ports 3000 and 3001 private. The sample API permits cross-origin requests and does not authenticate users.

## Install the locked dependencies

~~~sh
git clone --branch working https://github.com/fjellgrunn/sample-app.git
cd sample-app
npm ci
~~~

The dependency versions belong to this Fjell 4 project. For a new Fjell 5 project, start with the [Node.js examples](https://getfjell.com/example-node.html#standalone). Each example lists its own package versions.

## Start the two processes

Run `npm run dev:all` from the project root. Alternatively, use `npm run api:dev` in one terminal and `npm run dev:ui` in a second. Restart the API after editing server source. Its startup script builds the server once.

| Address | Check |
| --- | --- |
| [Widget list](http://localhost:3000/) | The default list hides inactive records. **Show inactive widgets** includes them. |
| [Queries](http://localhost:3000/cache-demo) | Run a full list and a finder, then inspect individual records. |
| [Debug](http://localhost:3000/cache-debug) | Inspect the browser caches. |
| [Verification](http://localhost:3000/certification) | Read the local checks and commands. |
| [API status](http://localhost:3001/api/status) | Compare widget, type and component counts. |
| [Database health](http://localhost:3001/health/database) | Confirm `database.status` is `healthy`. |

## Verify the same data three ways

1. Call `curl -fsS http://localhost:3001/api/widgets/summary`. With the [initial data](src/database/seed.ts), expect 11 total, 10 active and 1 inactive.
2. Open **Queries**. Choose **Get all widgets** and **Get active widgets**. Compare the returned IDs and field values. **Get button widgets** returns four rows on the original fixture.
3. If you have the SQLite CLI, read the file from another terminal in the checkout. Use read-only mode to avoid creating an empty database when the path is wrong.

~~~sh
sqlite3 -readonly sample-app.db 'SELECT isActive, count(*) FROM widgets GROUP BY isActive ORDER BY isActive'
~~~

The rows are `0|1` and `1|10`. Compare those counts with the HTTP response, then use [the cache checks](TWO_LAYER_CACHE_DEMO.md) to investigate differences.

## Troubleshooting

- **No response on port 3001** — Check that `npm run api:dev` built the server. In this checkout `npm run dev` starts only Next.js.
- **Different counts** — Check the current directory and whether `sample-app.db` already existed. The [database initializer](src/database/database.ts) can reuse an earlier database.
- **Old query result** — Inspect the request in the browser Network panel. Reset only the sample’s caches in its dedicated profile and repeat. Resetting a browser cache leaves SQLite intact.
- **Native driver installation fails** — Use a supported Node version and install your platform’s native build tools if a prebuilt SQLite binary is unavailable.

Stop the processes with Ctrl+C. For a clean second run, use a new disposable directory and browser profile.
