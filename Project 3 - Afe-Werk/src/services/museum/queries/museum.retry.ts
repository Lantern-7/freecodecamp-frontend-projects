
import { isRetryableMuseumError } from "../museum.errors";

/**
 * Shared retry policy for museum queries.
 *
 * Allows one retry for temporary failures.
 * Does not retry invalid requests, missing records,
 * or cancelled requests.
 */
export function museumQueryRetry(
  failureCount: number,
  error: Error,
): boolean {
  return (
    failureCount < 1 &&
    isRetryableMuseumError(error)
  );
}

/**
 * Retry delay with exponential backoff.
 *
 * First retry: 1 second.
 * Second retry: 2 seconds.
 * Maximum delay: 30 seconds.
 */
export function museumQueryRetryDelay(
  attemptIndex: number,
): number {
  return Math.min(
    1000 * 2 ** attemptIndex,
    30_000,
  );
}
