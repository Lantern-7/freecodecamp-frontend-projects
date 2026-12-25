import { useQuery } from "@tanstack/react-query";

import { clevelandMuseumService } from "../cleveland/cleveland.service";
import { museumQueryKeys } from "./museum.query-keys";
import { museumQueryRetry, museumQueryRetryDelay } from "./museum.retry";

export function useArtistArtworks(artistName: string | undefined, limit = 6) {
  return useQuery({
    queryKey: museumQueryKeys.artistArtworks(artistName ?? ""),
    queryFn: ({ signal }) => {
      if (!artistName) {
        throw new Error("An artist name is required.");
      }

      return clevelandMuseumService.getArtworksByArtist(
        artistName,
        limit,
        signal,
      );
    },
    enabled: Boolean(artistName?.trim()),
    staleTime: 1000 * 60 * 10,
    retry: museumQueryRetry,
    retryDelay: museumQueryRetryDelay,
  });
}
