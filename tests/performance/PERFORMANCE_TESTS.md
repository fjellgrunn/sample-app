# Measure widget query performance

This directory contains a test plan. The application’s `npm test` command runs correctness tests with coverage. It does not collect browser benchmarks. Use [the setup instructions](../../SETUP_INSTRUCTIONS.md) in an isolated environment with synthetic records.

## Establish a baseline

1. Record the commit, Node and browser versions, hardware, SQLite row counts and cache options. Use a dedicated browser profile.
2. Open [Queries](http://localhost:3000/cache-demo). Open the Network panel, clear the widget and type caches, then run **Get all widgets**. Keep the operation, returned IDs, elapsed time and the corresponding HTTP requests.
3. Repeat the exact query without changing the data. Confirm the same IDs return. Use requests to port 3001 to distinguish network reads from local work. A short duration alone does not establish a cache hit.
4. Repeat with **Get active widgets** and two different type IDs. Compare result sets with an independent database read before interpreting timings.

## Vary one condition per run

| Test | Change | Verify |
| --- | --- | --- |
| Volume | Grow the synthetic fixture in steps. Record the number of rows and serialized bytes. | Full results remain complete or the application reports its bound. Track time, requests and browser memory. |
| Concurrent readers | Start with two browser contexts and the same immutable fixture. | Compare query inputs, request counts, returned IDs and elapsed time in each context. |
| Invalidation | Rename one disposable record and request a fresh list. | Record when the new name appears in the full list, filtered list and individual read. Include old responses that arrive late. |
| Related data | Edit a type in an isolated test fixture, then read widgets and components. | Check which query results were invalidated and whether unrelated views changed. |
| Browser storage | Repeat a fixed query sequence, reload, then clear only the test profile’s cache. | Measure IndexedDB storage and memory at the same points in each run. |
| Network | Repeat the same reads with delayed responses and with the API unavailable. | Separate cached observations, empty results and failures. Verify recovery after reconnecting. |
| Resource limits | Use a smaller viewport and a documented CPU or network limit. | Check keyboard operation, readable errors and time to display the result. |

## Report observed results

Use a consistent number of repetitions for each comparison. Keep first reads separate from repeated reads. Include the sample count, median, p95, error count, data volume and relevant environment for each operation. Record incorrect results as failures even when the request finishes quickly.

Use targets from the application’s service requirements. The local example defines no production performance thresholds. See the [cache walkthrough](../../TWO_LAYER_CACHE_DEMO.md) and [verification scope](../../CERTIFICATION_IMPLEMENTATION_COMPLETE.md) for the separate correctness checks.
