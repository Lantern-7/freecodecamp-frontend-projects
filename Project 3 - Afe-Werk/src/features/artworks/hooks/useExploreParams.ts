import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

import {
  DEFAULT_EXPLORE_QUERY,
  type ExploreQueryState,
  type ExploreSortOption,
} from "../types";

const VALID_SORTS = new Set<ExploreSortOption>([
  "relevance",
  "title-asc",
  "artist-asc",
  "date-asc",
]);

function parsePositiveInt(value: string | null): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export function useExploreParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const state: ExploreQueryState = useMemo(() => {
    const rawQuery = searchParams.get("q");
    const q =
      rawQuery !== null && rawQuery.trim().length > 0
        ? rawQuery
        : DEFAULT_EXPLORE_QUERY;

    const departmentId = parsePositiveInt(
      searchParams.get("department"),
    );

    const isHighlight = searchParams.get("highlight") === "true";

    // Default to true for image-first gallery browsing unless explicitly "false"
    const onlyWithImages = searchParams.get("images") !== "false";

    const rawSort = searchParams.get("sort") as ExploreSortOption | null;
    const sort: ExploreSortOption =
      rawSort && VALID_SORTS.has(rawSort) ? rawSort : "relevance";

    const page = parsePositiveInt(searchParams.get("page")) ?? 1;

    return {
      q,
      departmentId,
      isHighlight,
      onlyWithImages,
      sort,
      page,
    };
  }, [searchParams]);

  const updateParams = useCallback(
    (
      updates: Partial<ExploreQueryState>,
      options?: { resetPage?: boolean },
    ) => {
      const next: ExploreQueryState = {
        ...state,
        ...updates,
        page:
          options?.resetPage !== false && updates.page === undefined
            ? 1
            : (updates.page ?? state.page),
      };

      const params = new URLSearchParams();

      if (next.q.trim() && next.q.trim() !== DEFAULT_EXPLORE_QUERY) {
        params.set("q", next.q.trim());
      }

      if (next.departmentId !== undefined) {
        params.set("department", String(next.departmentId));
      }

      if (next.isHighlight) {
        params.set("highlight", "true");
      }

      if (!next.onlyWithImages) {
        params.set("images", "false");
      }

      if (next.sort !== "relevance") {
        params.set("sort", next.sort);
      }

      if (next.page > 1) {
        params.set("page", String(next.page));
      }

      setSearchParams(params);
    },
    [state, setSearchParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  return {
    state,
    updateParams,
    resetFilters,
  };
}