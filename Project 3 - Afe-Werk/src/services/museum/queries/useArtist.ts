import { useQuery } from "@tanstack/react-query";

import { clevelandMuseumService } from "../cleveland/cleveland.service";
import { museumQueryKeys } from "./museum.query-keys";
import { museumQueryRetry, museumQueryRetryDelay } from "./museum.retry";

export function useArtist(originalId: string | undefined) {
  const isNumericId = Boolean(
    originalId && /^\d+$/.test(originalId.trim()),
  );

  return useQuery({
    queryKey: museumQueryKeys.artistDetail(originalId ?? ""),
    queryFn: ({ signal }) => {
      if (!originalId) {
        throw new Error("An artist ID is required.");
      }

      return clevelandMuseumService.getArtist(originalId, signal);
    },
    enabled: isNumericId,
    staleTime: 1000 * 60 * 15,
    retry: museumQueryRetry,
    retryDelay: museumQueryRetryDelay,
  });
}
