import { useQuery, useQueryClient } from "@tanstack/react-query";

import type { MuseumArtwork, MuseumSearchResult } from "../types";
import { clevelandMuseumService } from "../cleveland/cleveland.service";
import { museumQueryKeys } from "./museum.query-keys";
import {
  museumQueryRetry,
  museumQueryRetryDelay,
} from "./museum.retry";

/**
 * Retrieves one artwork using its original museum ID.
 * Uses any matching artwork already cached from Explore or Artist searches
 * as placeholderData so cards open immediately without blocking on a second fetch.
 */
export function useArtwork(originalId: string | undefined) {
  const queryClient = useQueryClient();

  const cachedArtwork = (() => {
    if (!originalId) return undefined;

    const searchQueries = queryClient.getQueriesData<MuseumSearchResult>({
      queryKey: museumQueryKeys.artworkSearches(),
    });

    for (const [, data] of searchQueries) {
      const match = data?.artworks.find(
        (item) => item.source.originalId === originalId,
      );
      if (match) return match;
    }

    const artistQueries = queryClient.getQueriesData<MuseumArtwork[]>({
      queryKey: museumQueryKeys.artists(),
    });

    for (const [, data] of artistQueries) {
      if (Array.isArray(data)) {
        const match = data.find(
          (item) => item.source.originalId === originalId,
        );
        if (match) return match;
      }
    }

    return undefined;
  })();

  return useQuery({
    queryKey: museumQueryKeys.artworkDetail(originalId ?? ""),

    queryFn: ({ signal }) => {
      if (!originalId) {
        throw new Error("An artwork ID is required.");
      }

      return clevelandMuseumService.getArtwork(originalId, signal);
    },

    enabled: Boolean(originalId?.trim()),

    initialData: cachedArtwork,

    staleTime: 1000 * 60 * 10,

    retry: museumQueryRetry,
    retryDelay: museumQueryRetryDelay,
  });
}
