import { createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { EvoostDataClient } from "@evoost-ai/data-sdk";

const client = new EvoostDataClient();
const first = (await client.listDatasets()).datasets[0];
if (!first) throw new Error("The public catalogue is empty.");
const response = await client.operation(
  "downloadCsv",
  { path: { id: first.id } },
  { responseType: "response" },
);
if (!response.body) throw new Error("The API returned no download body.");
await pipeline(
  Readable.fromWeb(response.body as import("node:stream/web").ReadableStream<Uint8Array>),
  createWriteStream(`${first.id}.csv`),
);
