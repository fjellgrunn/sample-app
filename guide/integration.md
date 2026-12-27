# Check the result of a widget write

| Boundary | What to inspect |
| --- | --- |
| [Client](../src/client/api/WidgetAPI.ts) | Which key and payload leave the browser? |
| [Express](../src/index.ts) | Did the middleware parse the JSON and send the request to the expected router? |
| [Widget route](../src/routes/widgetRoutes.ts) | Does the response preserve the operation’s HTTP status and the public data envelope? |
| [Library](../src/lib/WidgetLib.ts) | Did the normalized name and active type survive a fresh SQLite read? |
| [Widget cache](../src/client/cache/WidgetCache.ts) | Can an old item, complete query or filtered view still return the previous name? |
| [Query invalidation](../src/client/cache/invalidateCacheQueries.ts) | Which results need a new read? What prevents a late response from overwriting the fresh view? |

A passing mock test cannot establish disk persistence. A row read cannot establish what a cached browser will display. [Use separate observations](playbooks.md) and state what you have checked.

[Read the cache chapters](https://getfjell.com/books.html#route-cache) · [Compare the current Fjell 5 cache example](https://getfjell.com/example-node.html#sample-cache)
