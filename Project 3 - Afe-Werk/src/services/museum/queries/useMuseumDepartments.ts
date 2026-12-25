
import { useQuery } from "@tanstack/react-query";

import { clevelandMuseumService } from "../cleveland/cleveland.service";
import { museumQueryKeys } from "./museum.query-keys";
import {
  museumQueryRetry,
  museumQueryRetryDelay,
} from "./museum.retry";

/**
 * Retrieves the available museum departments.
 */
export function useMuseumDepartments() {
  return useQuery({
    queryKey: museumQueryKeys.departments(),

    queryFn: ({ signal }) =>
      clevelandMuseumService.getDepartments(signal),

    staleTime: 1000 * 60 * 60 * 24,

    retry: museumQueryRetry,
    retryDelay: museumQueryRetryDelay,
  });
}
