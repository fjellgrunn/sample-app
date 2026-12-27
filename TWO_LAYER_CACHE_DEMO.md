# Inspect the browser cache

The React client stores individual records and query results in IndexedDB. Express serves ordinary widget requests backed by SQLite. There are no `/api/cache/*` endpoints in this application.

[Start the application](SETUP_INSTRUCTIONS.md) · [Query component](src/client/components/CacheDemo.tsx) · [Client cache settings](src/client/cache/README.md) · [Tests](tests/client/components/CacheDemo.test.tsx)

## Run a full list and a finder

Open [Queries](http://localhost:3000/cache-demo) and the browser’s Network panel. Keep the database unchanged while comparing results.

| Control | Operation | Seeded result |
| --- | --- | --- |
| Get all widgets | `widgets.all(IQFactory.all().toQuery())` | 11 records |
| Get active widgets | `widgets.find('active', {})` | 10 records |
| Get all widget types | `types.all(IQFactory.all().toQuery())` | 5 types |
| Get button widgets | `widgets.find('byTypeCode', { code: 'BUTTON' })` | 4 records |
| Get by type | `widgets.find('byType', { widgetTypeId })` | Records for the selected type ID |

Expand **View records**. Each active widget must have the same ID in the full list. Choose two types in succession, then choose the first again. Compare the complete `widgetTypeId` on the result cards, including when a query returns zero rows. The cards show the latest result for each input.

## Distinguish a browser read from an API read

1. Choose **Clear widget and type caches** to reset the two caches used by this page. This leaves the component cache and database unchanged.
2. Repeat one query twice. Compare the IDs, request path and number of requests to port 3001. Check the [Debug page](http://localhost:3000/cache-debug) for cache state.
3. Compare with [the server summary](http://localhost:3001/api/widgets/summary). Time on the card measures the adapter call. Network latency, scheduling and local work can all affect it. The adapter result does not identify a cache hit.
4. On a failed read, the page removes the previous result for that input. Recheck the local API and retry. A separate result for a different input cannot satisfy the failed read.

## Check invalidation

Open the [widget list](http://localhost:3000/). **Refresh** clears the widget cache and requests a new list. Clearing only the query can leave an earlier Item value available in the browser. The [invalidation helper](src/client/cache/invalidateCacheQueries.ts) clears the query results and emits a query invalidation event. Compare the next result with a fresh server read. When invalidation fails, the page warns that the list may be out of date and offers a retry.

The [list tests](tests/client/components/WidgetList.test.tsx) and [cache tests](tests/client/cache/WidgetCache.test.tsx) use controlled calls. Verify real browser storage, permissions and concurrent writes separately.
