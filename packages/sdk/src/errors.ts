export type ErrorCode =
  | "INVALID_CONFIG"
  | "API_ERROR"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "CANCELLED"
  | "INVALID_RESPONSE"
  | "PAGINATION_ERROR"
  | "AMBIGUOUS_TERRITORY";

export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  [key: string]: unknown;
}

export class EvoostDataError extends Error {
  readonly code: ErrorCode;
  readonly status: number | undefined;
  readonly problem: ProblemDetails | undefined;
  readonly retryAfterMs: number | undefined;
  constructor(
    code: ErrorCode,
    message: string,
    options: {
      status?: number;
      problem?: ProblemDetails;
      retryAfterMs?: number;
      cause?: unknown;
    } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = "EvoostDataError";
    this.code = code;
    this.status = options.status;
    this.problem = options.problem;
    this.retryAfterMs = options.retryAfterMs;
  }
  toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      ...(this.status === undefined ? {} : { status: this.status }),
      ...(this.problem === undefined ? {} : { problem: this.problem }),
      ...(this.retryAfterMs === undefined ? {} : { retryAfterMs: this.retryAfterMs }),
    };
  }
}

export function invalid(message: string): never {
  throw new EvoostDataError("INVALID_CONFIG", message);
}
