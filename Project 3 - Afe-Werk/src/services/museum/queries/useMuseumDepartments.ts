
import { useQuery } from "@tanstack/react-query";

import { metMuseumService } from "../met/met.service";
import { museumQueryKeys } from "./museum.query-keys";

/*
 * Retrieves the available museum departments.
 */
export function useMuseumDepartments() {
  return useQuery({
    queryKey: museumQueryKeys.departments(),

    queryFn: ({ signal }) =>
      metMuseumService.getDepartments(signal),

    staleTime: 1000 * 60 * 60 * 24,
  });
}
