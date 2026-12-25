import { useQuery } from "@tanstack/react-query";

import { clevelandMuseumService } from "../cleveland/cleveland.service";
import { museumQueryKeys } from "./museum.query-keys";
import { museumQueryRetry, museumQueryRetryDelay } from "./museum.retry";

export function useArtistSearch(name: string, skip = 0, limit = 18) {
  return useQuery({
    queryKey: museumQueryKeys.artistSearch(name, skip, limit),
    queryFn: ({ signal }) =>
      clevelandMuseumService.searchArtists({ name, skip, limit }, signal),
    staleTime: 1000 * 60 * 10,
    retry: museumQueryRetry,
    retryDelay: museumQueryRetryDelay,
  });
}
