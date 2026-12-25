# What happens after a save?

| Boundary | What to inspect |
| --- | --- |
| [Client](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/src/client/api/WidgetAPI.ts) | Which key and payload leave the browser? |
| [Express](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/src/index.ts) | Did the middleware parse the JSON and send the request to the expected router? |
| [Widget route](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/src/routes/widgetRoutes.ts) | Does the response preserve the operation’s HTTP status and the public data envelope? |
| [Library](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/src/lib/WidgetLib.ts) | Did the normalized name and active type survive a fresh SQLite read? |
| [Widget cache](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/src/client/cache/WidgetCache.ts) | Can an old item, complete query or filtered view still return the previous name? |
| [Query invalidation](https://github.com/fjellgrunn/sample-app/blob/75855751a43065bd8e25958910c8c59ebd439f54/src/client/cache/invalidateCacheQueries.ts) | Which results need a new read? What prevents a late response from overwriting the fresh view? |

A passing mock test cannot establish disk persistence. A row read cannot establish what a cached browser will display. [Use separate observations](playbooks.md) and state what you have checked.

[Read the cache chapters](https://getfjell.com/books.html#route-cache) · [Compare the current Fjell 5 cache example](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/cache.mts)
