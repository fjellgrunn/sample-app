# Verification scope for the Fjell 4 example

The original project used a static certification checklist. The grades and dates were illustrative. They did not come from running tests. This repository provides a local example and makes no claim of production certification.

## Reproduce the checks

Use a [fresh installation](SETUP_INSTRUCTIONS.md), stop the development servers and run the commands at the repository root.

~~~sh
npm run lint
npm run type-check
npm run build
npm test
~~~

Record the Git commit, Node version, test results and any skips. Use the observed results for that checkout.

| Evidence | What it establishes |
| --- | --- |
| [Express tests](tests/index.test.ts) | Request parsing, response status, a rejected create and listener shutdown under test conditions. |
| [Widget library](src/lib/WidgetLib.ts) and [library tests](tests/lib) | Application validation and the behavior of the tested operations. |
| [Client tests](tests/client/api/WidgetAPI.test.ts) | Request construction with controlled transport. |
| [Cache tests](tests/client/cache/WidgetCache.test.tsx) | Behavior of the tested cache calls and event handlers. |
| [Integration checks](tests/integration/cache-consistency.test.ts) | Specific component and provider contracts in the fixture. |
| [Browser checks](TWO_LAYER_CACHE_DEMO.md) | The records and requests you observe in your own local run. |

A deployment requires separate evidence for authentication, access control, data retention, backups, failure recovery and performance with representative data. The [performance scenarios](tests/performance/PERFORMANCE_TESTS.md) are suggestions for designing a test.
