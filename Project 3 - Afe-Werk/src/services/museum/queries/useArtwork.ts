
import { useQuery } from "@tanstack/react-query";

import { metMuseumService } from "../met/met.service";
import { museumQueryKeys } from "./museum.query-keys";
import {
  museumQueryRetry,
  museumQueryRetryDelay,
} from "./museum.retry";

/**
 * Retrieves one artwork using its original museum ID.
 */
export function useArtwork(originalId: string | undefined) {
  return useQuery({
    queryKey: museumQueryKeys.artworkDetail(originalId ?? ""),

    queryFn: ({ signal }) => {
      if (!originalId) {
        throw new Error("An artwork ID is required.");
      }

      return metMuseumService.getArtwork(originalId, signal);
    },

    enabled: Boolean(originalId?.trim()),

    staleTime: 1000 * 60 * 10,

    retry: museumQueryRetry,
    retryDelay: museumQueryRetryDelay,
  });
}
