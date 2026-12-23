# @evoost-ai/data-sdk

Official TypeScript client for [eVoost Data](https://data.evoost.ai/en/developers/sdk).
Read-only public housing evidence, anonymously: no API key, account or configuration.
MIT applies to this code; each dataset retains its source's terms and attribution.

**Release status:** prepared for first publication, not yet advertised as available on npm.
Build/install the validated tarball from the [source repository](https://github.com/evoost-ai/evoost-data-sdk).
After publication: `npm install @evoost-ai/data-sdk`.

```ts
import { EvoostDataClient, EvoostDataError } from '@evoost-ai/data-sdk';

const client = new EvoostDataClient();
const catalogue = await client.listDatasets({ country: 'ES' });
const matches = await client.searchTerritories({ q: 'Palma', country: 'ES' });
// Inspect every match; a name is not a unique territorial identifier.
const datasetId = catalogue.datasets[0]!.id;
const description = await client.getDataset(datasetId);
const page = await client.queryRows(datasetId, { limit: 100 });
console.log(description.citation, page.dataset, matches.territories);

for await (const row of client.iterateRows(datasetId, { limit: 500 })) {
  // Complete iteration; row values preserve nulls and the source's precision.
  console.log(row);
}
```

## Typed access

All public REST operations have generated request and result types; no runtime dependencies.
Convenience methods: `listCountries`, `listDatasets`, `getDataset`, `searchTerritories`,
`getTerritory`, `listFindings`, `getFinding`, `listSeries`, `getSeries`, `queryRows`,
`iteratePages`, `iterateRows`, `downloadCsv`, `compareTerritories`, `capabilities`.
Each takes an optional final `{ signal, timeoutMs }` argument.

```ts
const chartCatalogue = await client.listSeries();
if ('datasets' in chartCatalogue && chartCatalogue.datasets[0]) {
  const descriptor = await client.listSeries({ dataset: chartCatalogue.datasets[0].id });
  if ('territories' in descriptor && descriptor.measures[0] && descriptor.territories[0]) {
    const series = await client.getSeries({
      dataset: descriptor.id,
      measure: descriptor.measures[0].name,
      territories: descriptor.territories[0].id,
      revision: descriptor.revision,
    });
    console.log(series);
  }
}
const countries = await client.operation('listCountries', {});
const dataset = await client.get('/datasets/{id}', { path: { id: datasetId } });
const report = await client.compareTerritories(['Madrid', 'Barcelona', 'Valencia']);
```

Discover actual dataset/measure identifiers with `listSeries`, as above. Generic `operation(operationId,
{ path?, query? }, options?)` and `get(pathTemplate, parameters, options?)` cover the full
OpenAPI, including analytical reports, definitions, regulations, revisions and downloads.
`operationCatalog`, `operations`, `paths`, `components`, `JsonResult<OperationId>`,
`Dataset`, `Territory`, `Series`, `RowPage` and `DataRow` are exported.

`queryRows` accepts column equality filters and `_gte`, `_lte`, `_gt`, `_lt`, `_ne`, `_in`
(comma-separated), `_contains` suffixes, plus `columns`, `order_by`, `order`, `limit`, `offset`.
`limit` is a **page size**, not a total limit when iterating. Only dataset rows are automatically
paginated. Catalogue lists are not paginated; territory search is capped by the API at 500
matches and has no supported offset. `searchTerritories` defaults to 500 and adds explicit
`search: { limit, possiblyTruncated, countIsReturnedOnly: true }` metadata. Narrow a search that
reaches its cap; its `count` is not the total number of possible matches.
`iteratePages` retains each page's source metadata. Iterators detect changed editions/totals,
invalid pagination and a configured `{ maxPages }` bound; they throw rather than silently
returning an incomplete result. If iteration throws, discard already-yielded rows/pages rather
than treating them as a complete or mixed-edition result. A consumer may explicitly break an iterator.

## Downloads and cancellation

```ts
const abort = new AbortController();
const response = await client.operation('downloadCsv', {
  path: { id: datasetId },
}, { responseType: 'response', signal: abort.signal });
console.log(response.headers.get('content-type'));
// response.body is a Web ReadableStream: pipe it to a file or browser sink.
// Use responseType: 'text' for small text exports or 'stream' for the body alone.
// Consume or cancel the body; its timeout remains active until it finishes.
```

JSON is the default. Text endpoints or `query.format=csv|markdown` require an explicit
`responseType` (`text`, `stream`, `response`); they are never misrepresented as typed JSON.
Streaming does not buffer a full download or retry after bytes have been delivered.
`downloadCsv(id)` returns a Web `ReadableStream<Uint8Array>`.
Archived CSV uses `operation('downloadDatasetRevision', {path:{id, revision}}, {responseType:'stream'})`.
Raw CSV retains exactly the source's format. Values may be spreadsheet formulas: import it
as data, not trusted spreadsheet code.

## Reliability and environments

```ts
const controlled = new EvoostDataClient({
  baseUrl: 'https://data.evoost.ai/api/v1',
  timeoutMs: 30_000, maxRetries: 2,
  retryDelayMs: 250, maxRetryDelayMs: 10_000,
});
try {
  await controlled.listCountries({ signal: AbortSignal.timeout(5_000) });
} catch (error) {
  if (error instanceof EvoostDataError) console.error(error.toJSON());
}
```

Retries cover network errors, per-attempt timeouts, HTTP 408/429/500/502/503/504. At most ten
retries can be configured. Each attempt includes its body-read deadline (maximum 300,000 ms).
`Retry-After` accepts seconds or an HTTP date; a delay above the configured maximum fails
immediately with that value rather than retrying before the server allows it. Backoff and
downloads are cancellable. Configuration, HTTP/RFC 9457, transport, timeout, cancellation,
invalid-response, pagination and ambiguous-territory errors have stable `code` fields.
The generated types describe the contract; JSON payloads are not fully runtime-schema-validated.

ES modules, Node >=22.18, and modern browsers with Fetch, Web Streams and AbortController.
The SDK imports no Node built-ins, emits no CommonJS wrapper and sets `sideEffects: false`.
Bundlers can tree-shake unused exports. Inject `fetch` for custom transports and tests.
No credentials, cookies, analytics or global mutable configuration are added.
