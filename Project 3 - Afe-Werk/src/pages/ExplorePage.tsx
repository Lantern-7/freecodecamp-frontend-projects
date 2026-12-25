import { useMemo } from "react";

import { ApiErrorState } from "../components/common/ApiErrorState";
import { ArtworkGrid } from "../components/common/ArtworkGrid";
import { ArtworkGridSkeleton } from "../components/common/ArtworkGridSkeleton";
import { PartialFailureNotice } from "../components/common/PartialFailureNotice";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ExploreFilterBar } from "../features/artworks/components/ExploreFilterBar";
import { ExplorePagination } from "../features/artworks/components/ExplorePagination";
import { ExploreSearchBar } from "../features/artworks/components/ExploreSearchBar";
import { useExploreParams } from "../features/artworks/hooks/useExploreParams";
import { EXPLORE_PAGE_SIZE } from "../features/artworks/types";
import { sortArtworks } from "../features/artworks/utils/sortArtworks";
import { toArtworkSummary } from "../features/artworks/utils/toArtworkSummary";
import {
  useArtworkSearch,
  useMuseumDepartments,
} from "../services/museum/queries";

export default function ExplorePage() {
  const { state, updateParams, resetFilters } = useExploreParams();
  const offset = (state.page - 1) * EXPLORE_PAGE_SIZE;

  const departmentsQuery = useMuseumDepartments();

  const searchQuery = useArtworkSearch({
    q: state.q,
    limit: EXPLORE_PAGE_SIZE,
    offset,
    hasImages: state.onlyWithImages ? true : undefined,
    onlyWithImages: state.onlyWithImages,
    departmentId: state.departmentId,
    isHighlight: state.isHighlight ? true : undefined,
  });

  const sortedSummaries = useMemo(() => {
    if (!searchQuery.data) {
      return [];
    }

    const sorted = sortArtworks(searchQuery.data.artworks, state.sort);
    return sorted.map(toArtworkSummary);
  }, [searchQuery.data, state.sort]);

  const handlePageChange = (nextPage: number) => {
    updateParams({ page: nextPage }, { resetPage: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Cleveland Museum of Art"
          title="Explore artworks"
          description="Search paintings, prints, sculptures, and historical artifacts from the Cleveland Museum of Art."
        />

        <div className="space-y-6">
          <ExploreSearchBar
            query={state.q}
            onQueryChange={(nextQuery) => updateParams({ q: nextQuery })}
          />

          <ExploreFilterBar
            state={state}
            departments={departmentsQuery.data ?? []}
            isLoadingDepartments={departmentsQuery.isLoading}
            onUpdate={(updates) => updateParams(updates)}
            onReset={resetFilters}
          />
        </div>

        <div className="mt-10">
          {searchQuery.isLoading && (
            <ArtworkGridSkeleton count={EXPLORE_PAGE_SIZE} columns={4} />
          )}

          {searchQuery.isError && (
            <ApiErrorState
              error={searchQuery.error}
              onRetry={() => void searchQuery.refetch()}
              isRetrying={searchQuery.isRefetching}
            />
          )}

          {searchQuery.isSuccess && (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
                <p>
                  Showing{" "}
                  <strong className="text-foreground">
                    {sortedSummaries.length}
                  </strong>{" "}
                  {sortedSummaries.length === 1 ? "artwork" : "artworks"} out of{" "}
                  <strong className="text-foreground">
                    {searchQuery.data.total.toLocaleString()}
                  </strong>{" "}
                  matches for{" "}
                  <span className="text-foreground">"{state.q}"</span>
                </p>

                {searchQuery.isFetching && (
                  <span className="text-xs uppercase tracking-wider text-accent">
                    Updating...
                  </span>
                )}
              </div>

              <PartialFailureNotice
                failedCount={searchQuery.data.failedObjectIds.length}
              />

              <ArtworkGrid
                artworks={sortedSummaries}
                columns={4}
                emptyMessage="No artworks matched your search and filters. Try broadening your query or resetting filters."
              />

              <ExplorePagination
                currentPage={state.page}
                totalResults={searchQuery.data.total}
                pageSize={EXPLORE_PAGE_SIZE}
                isFetching={searchQuery.isFetching}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </Container>
    </section>
  );
}