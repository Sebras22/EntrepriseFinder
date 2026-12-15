export type UpstreamErrorKind = "rate_limited" | "unavailable" | "invalid_response";

export class UpstreamError extends Error {
  constructor(
    readonly kind: UpstreamErrorKind,
    message: string,
  ) {
    super(message);
    this.name = "UpstreamError";
  }
}
