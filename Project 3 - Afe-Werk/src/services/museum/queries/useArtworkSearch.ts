
import { useQuery } from "@tanstack/react-query";

import type { MuseumSearchParams } from "../types";
import { metMuseumService } from "../met/met.service";
import { museumQueryKeys } from "./museum.query-keys";
import {
  museumQueryRetry,
  museumQueryRetryDelay,
} from "./museum.retry";

/**
 * Searches museum artworks using the normalized museum service.
 */
export function useArtworkSearch(params: MuseumSearchParams) {
  return useQuery({
    queryKey: museumQueryKeys.artworkSearch(params),

    queryFn: ({ signal }) =>
      metMuseumService.searchArtworks(params, signal),

    enabled: params.q.trim().length > 0,

    staleTime: 1000 * 60 * 5,

    retry: museumQueryRetry,
    retryDelay: museumQueryRetryDelay,
  });
}
