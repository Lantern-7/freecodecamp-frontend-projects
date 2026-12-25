import type {
  MetArtworkResponse,
  MetDepartmentsResponse,
  MetSearchParams,
  MetSearchResponse,
} from "./met.types";

 // The Met API uses different versions for search and object endpoints.

const MET_API_BASE_URL =
  "https://collectionapi.metmuseum.org/public/collection";

interface MetRequestOptions {
  signal?: AbortSignal;
}

export class MetApiError extends Error {
  readonly status: number | null;
  readonly endpoint: string;

  constructor(
    message: string,
    endpoint: string,
    status: number | null = null,
  ) {
    super(message);

    this.name = "MetApiError";
    this.endpoint = endpoint;
    this.status = status;
  }
}


 // Builds a URL with optional query parameters.

function buildUrl(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
): URL {
  const url = new URL(
    `${MET_API_BASE_URL}/${endpoint.replace(/^\/+/, "")}`,
  );

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url;
}

/**
 * Extracts an error message from an API response.
 */
function extractErrorMessage(
  responseBody: unknown,
  fallback: string,
): string {
  if (
    typeof responseBody === "object" &&
    responseBody !== null &&
    "message" in responseBody &&
    typeof responseBody.message === "string"
  ) {
    return responseBody.message;
  }

  return fallback;
}

/*
 * Generic HTTP GET request handler.
 *
 * Handles:
 * - URL construction
 * - HTTP requests
 * - Network failures
 * - HTTP error responses
 * - Invalid JSON responses
 */
async function getJson<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
  options?: MetRequestOptions,
): Promise<T> {
  const url = buildUrl(endpoint, params);

  let response: Response;

  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: options?.signal,
    });
  } catch (error) {
    // Preserve cancellation so TanStack Query can handle it.
    if (
      error instanceof Error &&
      error.name === "AbortError"
    ) {
      throw error;
    }

    throw new MetApiError(
      "Unable to connect to The Met API. Check your internet connection and try again.",
      endpoint,
    );
  }

  const responseText = await response.text();

  let responseData: unknown;

  try {
    responseData = JSON.parse(responseText);
  } catch {
    throw new MetApiError(
      response.ok
        ? "The Met API returned an invalid JSON response."
        : `The Met API request failed with status ${response.status}.`,
      endpoint,
      response.status,
    );
  }

  if (!response.ok) {
    throw new MetApiError(
      extractErrorMessage(
        responseData,
        `The Met API request failed with status ${response.status}.`,
      ),
      endpoint,
      response.status,
    );
  }

  return responseData as T;
}


 // Validates search pagination parameters.
 
function validatePagination(
  offset: number | undefined,
  limit: number | undefined,
): void {
  const actualOffset = offset ?? 0;
  const actualLimit = limit ?? 100;

  if (!Number.isInteger(actualOffset) || actualOffset < 0) {
    throw new RangeError(
      "Search offset must be a non-negative integer.",
    );
  }

  if (
    !Number.isInteger(actualLimit) ||
    actualLimit < 1 ||
    actualLimit > 500
  ) {
    throw new RangeError(
      "Search limit must be an integer between 1 and 500.",
    );
  }

  if (actualOffset + actualLimit > 10000) {
    throw new RangeError(
      "The Met API does not allow offset plus limit to exceed 10,000.",
    );
  }
}

/*
 * Searches The Met collection.
 * Returns matching artwork IDs, not complete artwork records.
 */
async function searchArtworks(
  params: MetSearchParams,
  options?: MetRequestOptions,
): Promise<MetSearchResponse> {
  if (!params.q.trim()) {
    throw new Error("A search term is required.");
  }

  validatePagination(params.offset, params.limit);

  return getJson<MetSearchResponse>(
    "v1.1/search",
    {
      ...params,
      q: params.q.trim(),
    },
    options,
  );
}

/*
 * Retrieves the complete metadata for one artwork.
 */
async function getArtwork(
  objectId: number,
  options?: MetRequestOptions,
): Promise<MetArtworkResponse> {
  if (!Number.isSafeInteger(objectId) || objectId <= 0) {
    throw new RangeError(
      "Artwork ID must be a positive safe integer.",
    );
  }

  return getJson<MetArtworkResponse>(
    `v1/objects/${objectId}`,
    undefined,
    options,
  );
}

/*
 * Retrieves all available Met departments.
 */
async function getDepartments(
  options?: MetRequestOptions,
): Promise<MetDepartmentsResponse> {
  return getJson<MetDepartmentsResponse>(
    "v1/departments",
    undefined,
    options,
  );
}

/*
 * Public Met API client.
 */
export const metApiClient = {
  searchArtworks,
  getArtwork,
  getDepartments,
};
