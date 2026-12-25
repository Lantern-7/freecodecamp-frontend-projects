import type {
  MuseumArtwork,
  MuseumDepartment,
  MuseumSearchParams,
  MuseumSearchResult,
  MuseumService,
} from "../index";

import { metApiClient } from "./met.client";
import { normalizeMetArtwork } from "./met.adapter";
import type { MetArtworkResponse } from "./met.types";

/*
 * Number of artwork detail requests allowed simultaneously.
 *
 * This prevents large searches from creating an excessive
 * number of concurrent HTTP requests.
 */
const REQUEST_CONCURRENCY = 5;

/*
 * Default number of artworks requested when the caller
 * does not specify a page size.
 */
const DEFAULT_PAGE_SIZE = 20;

/*
 * Retrieves artwork details in controlled batches.
 *
 * Failed individual artwork requests are recorded instead
 * of causing the entire search operation to fail.
 */
async function fetchArtworkBatch(
  objectIds: number[],
  signal?: AbortSignal,
): Promise<{
  artworks: MuseumArtwork[];
  failedObjectIds: number[];
}> {
  const artworks: MuseumArtwork[] = [];
  const failedObjectIds: number[] = [];

  for (
    let index = 0;
    index < objectIds.length;
    index += REQUEST_CONCURRENCY
  ) {
    if (signal?.aborted) {
      throw new DOMException("Request aborted.", "AbortError");
    }

    const batch = objectIds.slice(
      index,
      index + REQUEST_CONCURRENCY,
    );

    const results = await Promise.all(
      batch.map(async (objectId) => {
        try {
          const response: MetArtworkResponse =
            await metApiClient.getArtwork(objectId, { signal });

          return {
            success: true as const,
            artwork: normalizeMetArtwork(response),
          };
        } catch (error) {
          if (
            signal?.aborted ||
            (error instanceof Error && error.name === "AbortError")
          ) {
            throw error;
          }

          return {
            success: false as const,
            objectId,
          };
        }
      }),
    );

    for (const result of results) {
      if (result.success) {
        artworks.push(result.artwork);
      } else {
        failedObjectIds.push(result.objectId);
      }
    }
  }

  return {
    artworks,
    failedObjectIds,
  };
}

/*
 * Converts shared search parameters into Met-specific
 * search parameters.
 */
function toMetSearchParams(params: MuseumSearchParams) {
  return {
    q: params.q,
    limit: params.limit ?? DEFAULT_PAGE_SIZE,
    offset: params.offset ?? 0,

    hasImages: params.hasImages,
    isHighlight: params.isHighlight,

    title: params.title,
    tags: params.tags,
    artistOrCulture: params.artistOrCulture,
    isOnView: params.isOnView,

    departmentId: params.departmentId,
    medium: params.medium,
    geoLocation: params.geoLocation,

    dateBegin: params.dateBegin,
    dateEnd: params.dateEnd,
  };
}

/*
 * Met Museum service implementation.
 */
export const metMuseumService: MuseumService = {
  /*
   * Searches The Met collection and retrieves normalized
   * artwork records for the returned object IDs.
   */
  async searchArtworks(
    params: MuseumSearchParams,
    signal?: AbortSignal,
  ): Promise<MuseumSearchResult> {
    if (!params.q.trim()) {
      throw new Error("A search term is required.");
    }

    const searchResponse = await metApiClient.searchArtworks(
      toMetSearchParams(params),
      { signal },
    );

    const objectIds = searchResponse.objectIDs ?? [];

    const result = await fetchArtworkBatch(objectIds, signal);

    return {
      total: searchResponse.total,
      artworks: result.artworks,
      failedObjectIds: result.failedObjectIds,
    };
  },

  /*
   * Retrieves and normalizes one Met artwork.
   */
  async getArtwork(
    originalId: string,
    signal?: AbortSignal,
  ): Promise<MuseumArtwork> {
    const objectId = Number(originalId);

    if (
      !Number.isSafeInteger(objectId) ||
      objectId <= 0 ||
      originalId.trim() === ""
    ) {
      throw new RangeError("A valid Met artwork ID is required.");
    }

    const response = await metApiClient.getArtwork(objectId, {
      signal,
    });

    return normalizeMetArtwork(response);
  },

  /*
   * Retrieves and normalizes Met departments.
   */
  async getDepartments(
    signal?: AbortSignal,
  ): Promise<MuseumDepartment[]> {
    const response = await metApiClient.getDepartments({ signal });

    return response.departments.map((department) => ({
      id: department.departmentId,
      name: department.displayName,
    }));
  },
};
