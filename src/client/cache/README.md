# IndexedDB configuration

The browser initializes separate caches for widgets, types and contained components. Inspect the configured names in the browser’s IndexedDB storage view for the local UI origin.

| Cache | Database | Object store |
| --- | --- | --- |
| [Widget](WidgetCache.ts) | `WidgetAppCache_Widgets` | `widgets` |
| [Widget type](WidgetTypeCache.ts) | `WidgetAppCache_WidgetTypes` | `widgetTypes` |
| [Component](WidgetComponentCache.ts) | `FjellTestCache_Components` | `widget_components` |

The `twoLayer` options set `itemTTL` to 900 seconds, `queryTTL` to 300 and `facetTTL` to 60. Check the installed cache implementation to determine when an entry expires or is invalidated. A time limit cannot prove that the server has no newer revision.

[CacheInitializer](../providers/CacheInitializer.tsx) prepares the browser caches. [ClientCache](ClientCache.ts) gives providers access to the initialized instances. [Query invalidation](invalidateCacheQueries.ts) clears query results and notifies subscribers. [Cache utilities](index.ts) expose separate invalidation and reset operations.

Use the [query walkthrough](../../../TWO_LAYER_CACHE_DEMO.md) to compare an observed API read with a repeated query. IndexedDB can persist across reloads. A cached response alone cannot establish that an offline write was accepted or that a later read remains authorized.
