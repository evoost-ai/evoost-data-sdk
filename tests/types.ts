import { EvoostDataClient } from "@evoost-ai/data-sdk";
import type { DataRow, JsonResult } from "@evoost-ai/data-sdk";

const client = new EvoostDataClient();
async function typeAssertions() {
  const datasets = await client.listDatasets({ country: "ES" });
  const source: string = datasets.datasets[0]!.source;
  const country: string = (await client.listCountries()).countries[0]!.code;
  const rows: AsyncIterable<DataRow> = client.iterateRows("id", { year_gte: 2020 });
  const series = await client.getSeries({
    dataset: "id",
    measure: "value",
    territories: "ES:ine:28079",
  });
  const edition: string = series.source.revision.id;
  const path = await client.get("/datasets/{id}", { path: { id: "id" } });
  const result: JsonResult<"getDataset"> = path;
  const csv: string = await client.operation(
    "downloadCsv",
    { path: { id: "x" } },
    { responseType: "text" },
  );
  const stream: ReadableStream<Uint8Array> = await client.downloadCsv("x");
  // @ts-expect-error Unsupported query parameter.
  await client.listDatasets({ invented: "no" });
  // @ts-expect-error getSeries requires measure and territories.
  await client.getSeries({ dataset: "x" });
  // @ts-expect-error Path parameters are required.
  await client.get("/datasets/{id}", {});
  // @ts-expect-error Paths are restricted to the public OpenAPI.
  await client.get("/private/customers", {});
  // @ts-expect-error Missing operationId.
  await client.operation("invented", {});
  // @ts-expect-error The actual response has no invented property.
  void series.notAField;
  return { source, country, rows, edition, result, csv, stream };
}
void typeAssertions;
