
/**
 * Museum API error utilities.
 *
 * These helpers normalize errors from different museum
 * providers into consistent application-level behavior.
 */

interface HttpErrorLike {
  status?: number;
  response?: {
    status?: number;
  };
}

/**
 * Determines whether an error represents request cancellation.
 */

export function isRequestCancelled(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "AbortError"
  );
}

/**
 * Extracts an HTTP status code when one is available.
 *
 * Supports common fetch wrappers and HTTP client error shapes.
 */
export function getHttpStatus(error: unknown): number | undefined {
  if (!error || typeof error !== "object") {
    return undefined;
  }

  const candidate = error as HttpErrorLike;
  const status = candidate.status ?? candidate.response?.status;

  return typeof status === "number" ? status : undefined;
}

/**
 * Determines whether an error should be retried.
 */
export function isRetryableMuseumError(error: unknown): boolean {
  if (isRequestCancelled(error) || error instanceof RangeError) {
    return false;
  }

  const status = getHttpStatus(error);

  if (status !== undefined) {
    return (
      status === 408 ||
      status === 429 ||
      status >= 500
    );
  }

  // Retry network/connection errors wrapped without an HTTP status.
  return error instanceof TypeError || error instanceof Error;
}

/**
 * Returns a user-friendly message for museum API errors.
 */
export function getMuseumErrorMessage(error: unknown): string {
  if (isRequestCancelled(error)) {
    return "This request was cancelled.";
  }

  const status = getHttpStatus(error);

  if (status === 400) {
    return "The museum could not process this request. Check your search criteria.";
  }

  if (status === 401 || status === 403) {
    return "Access to the museum collection is currently unavailable.";
  }

  if (status === 404) {
    return "The requested artwork could not be found.";
  }

  if (status === 408) {
    return "The request took too long. Please try again.";
  }

  if (status === 429) {
    return "The museum service is receiving too many requests. Please wait before trying again.";
  }

  if (status !== undefined && status >= 500) {
    return "The museum service is temporarily unavailable. Please try again later.";
  }

  if (error instanceof RangeError) {
    return "The requested artwork could not be found.";
  }

  if (error instanceof TypeError) {
    return "Unable to connect to the museum service. Check your internet connection.";
  }

  return "Something went wrong while retrieving museum data. Please try again.";
}
