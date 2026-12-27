# Query a contained widget component

A widget has a primary key. A component belongs to a widget. Its identity includes a parent location. A lookup keyed only by the component ID can return a record under a different widget.

## Single records and lists

| Operation | This application |
| --- | --- |
| Load one widget by key | [WidgetLoad](../src/client/providers/WidgetProvider.tsx) uses the primary Item provider. |
| Query widgets | [WidgetQuery and WidgetsQuery](../src/client/providers/WidgetProvider.tsx) wrap the single-result and list providers. |
| Load one component | [WidgetComponentLoad](../src/client/providers/WidgetComponentProvider.tsx) uses the contained Item provider. |
| Query components | [WidgetComponentsQuery](../src/client/providers/WidgetComponentProvider.tsx) uses `CItemsQuery` and `WidgetContext`. |

`CItemQuery` is the single-result query form. The component list uses the plural `CItemsQuery`. Inspect [the client](../src/client/api/WidgetAPI.ts) and [cache coordinate](../src/client/cache/WidgetComponentCache.ts) for the widget and component types. A filter on `widgetId` and the parent location serve different purposes. Preserve both where the operation requires them.

## Test the parent location

Use two synthetic parent widgets and a child ID of `0` under each in an isolated cache test. Load the first result and then query with the other parent. Verify every returned key has the requested location. Clear one result and recheck the other. A matching count cannot establish ownership.

[Setup](../SETUP_INSTRUCTIONS.md) · [Provider checks](../tests/integration/cache-consistency.test.ts) · [Current Item model](https://getfjell.com/items.html)
