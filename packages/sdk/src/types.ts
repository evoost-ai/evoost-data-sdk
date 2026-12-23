import type { operations, paths } from "./generated/schema.js";
import type { operationCatalog } from "./generated/operations.js";

export type OperationId = keyof operations;
export type ApiPath = keyof paths;
export type QueryValue = string | number | boolean | undefined;
export type RowQuery = {
  columns?: string;
  order_by?: string;
  order?: "asc" | "desc";
  limit?: number;
  offset?: number;
  [columnOrOperator: string]: QueryValue;
};
export type Query<K extends OperationId> = K extends "queryDataset"
  ? RowQuery
  : NonNullable<operations[K]["parameters"]["query"]>;
export type PathParameters<K extends OperationId> = NonNullable<
  operations[K]["parameters"]["path"]
>;
type Part<Name extends string, T> = [T] extends [never]
  ? { [P in Name]?: never }
  : Record<never, never> extends T
    ? { [P in Name]?: T }
    : { [P in Name]: T };
export type OperationParameters<K extends OperationId> = Part<"path", PathParameters<K>> &
  Part<"query", Query<K>>;
export type JsonResult<K extends OperationId> = operations[K]["responses"][200] extends {
  content: { "application/json": infer T };
}
  ? T
  : never;
export type PathOperation<P extends ApiPath> = {
  [K in OperationId]: (typeof operationCatalog)[K]["path"] extends P ? K : never;
}[OperationId];
export type ResponseMode = "json" | "text" | "response" | "stream";
export type Result<K extends OperationId, M extends ResponseMode> = M extends "response"
  ? Response
  : M extends "stream"
    ? ReadableStream<Uint8Array>
    : M extends "text"
      ? string
      : JsonResult<K>;

export interface RequestOptions<M extends ResponseMode = "json"> {
  signal?: AbortSignal;
  responseType?: M;
  timeoutMs?: number;
}
export interface ClientOptions {
  /** Full API base, not the website origin. No credentials are accepted or sent. */
  baseUrl?: string;
  fetch?: typeof globalThis.fetch;
  /** Per-attempt deadline, including reading the body. Default 30,000; maximum 300,000. */
  timeoutMs?: number;
  /** Retries after the initial attempt. Default 2; maximum 10. Only transient failures retry. */
  maxRetries?: number;
  retryDelayMs?: number;
  /** Default 10,000. Longer Retry-After values fail rather than retrying early. */
  maxRetryDelayMs?: number;
}
export interface PaginationOptions extends RequestOptions {
  /** Exceeding a bound throws; partial data is never presented as a complete result. */
  maxPages?: number;
}
export type RowPage = JsonResult<"queryDataset">;
export type DataRow = RowPage["rows"][number];
export type Dataset = JsonResult<"getDataset">;
export type Territory = JsonResult<"findTerritories">["territories"][number];
export type Series = JsonResult<"getSeries">;
