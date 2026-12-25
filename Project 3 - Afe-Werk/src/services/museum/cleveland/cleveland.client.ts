import type {
  ClevelandArtworksResponse,
  ClevelandCreatorsResponse,
  ClevelandSingleArtworkResponse,
  ClevelandSingleCreatorResponse,
} from "./cleveland.types";

const CLEVELAND_API_BASE_URL =
  "https://openaccess-api.clevelandart.org/api";

interface ClevelandRequestOptions {
  signal?: AbortSignal;
}

export class ClevelandApiError extends Error {
  readonly status: number | null;
  readonly endpoint: string;

  constructor(
    message: string,
    endpoint: string,
    status: number | null = null,
  ) {
    super(message);
    this.name = "ClevelandApiError";
    this.endpoint = endpoint;
    this.status = status;
  }
}

function buildUrl(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
): URL {
  const url = new URL(
    `${CLEVELAND_API_BASE_URL}/${endpoint.replace(/^\/+/, "")}`,
  );

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url;
}

async function getJson<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
  options?: ClevelandRequestOptions,
): Promise<T> {
  const url = buildUrl(endpoint, params);
  let response: Response;

  try {
    response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: options?.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }

    throw new ClevelandApiError(
      "Unable to connect to the Cleveland Museum of Art API.",
      endpoint,
    );
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new ClevelandApiError(
      `Cleveland API request failed with status ${response.status}.`,
      endpoint,
      response.status,
    );
  }

  if (!response.ok) {
    throw new ClevelandApiError(
      `Cleveland API request failed with status ${response.status}.`,
      endpoint,
      response.status,
    );
  }

  return data as T;
}

export interface ClevelandArtworkSearchParams {
  q?: string;
  artists?: string;
  department?: string;
  has_image?: 1;
  cc0?: 1;
  skip?: number;
  limit?: number;
}

export const clevelandApiClient = {
  searchArtworks(
    params: ClevelandArtworkSearchParams,
    options?: ClevelandRequestOptions,
  ) {
    return getJson<ClevelandArtworksResponse>(
      "artworks/",
      {
        q: params.q,
        artists: params.artists,
        department: params.department,
        has_image: params.has_image,
        cc0: params.cc0,
        skip: params.skip,
        limit: params.limit,
      },
      options,
    );
  },

  getArtwork(id: number, options?: ClevelandRequestOptions) {
    return getJson<ClevelandSingleArtworkResponse>(
      `artworks/${id}`,
      undefined,
      options,
    );
  },

  searchCreators(
    params: { name?: string; skip?: number; limit?: number },
    options?: ClevelandRequestOptions,
  ) {
    return getJson<ClevelandCreatorsResponse>(
      "creators/",
      {
        name: params.name,
        skip: params.skip,
        limit: params.limit,
      },
      options,
    );
  },

  getCreator(id: number, options?: ClevelandRequestOptions) {
    return getJson<ClevelandSingleCreatorResponse>(
      `creators/${id}`,
      undefined,
      options,
    );
  },
};