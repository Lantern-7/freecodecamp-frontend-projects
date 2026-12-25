import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { ApiErrorState } from "../components/common/ApiErrorState";
import { ArtistCard } from "../components/common/ArtistCard";
import { ArtworkGridSkeleton } from "../components/common/ArtworkGridSkeleton";
import { EmptyState } from "../components/common/EmptyState";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ARTISTS_CATALOG } from "../features/artists/data/artistsData";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useArtistSearch } from "../services/museum/queries";
import type { ArtistSummary } from "../types/artist";

export default function ArtistsPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 400);

  const artistsQuery = useArtistSearch(debouncedSearch, 0, 18);

  const featuredAfewerk = useMemo(() => {
    const afewerk = ARTISTS_CATALOG.find((a) => a.id === "afewerk-tekle");
    if (!afewerk) return null;

    if (
      debouncedSearch &&
      !afewerk.name.toLowerCase().includes(debouncedSearch.toLowerCase()) &&
      !(afewerk.nationality ?? "")
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())
    ) {
      return null;
    }

    return afewerk;
  }, [debouncedSearch]);

  const liveArtists: ArtistSummary[] = useMemo(() => {
    if (!artistsQuery.data) return [];

    return artistsQuery.data.artists.map((artist) => ({
      id: artist.originalId,
      name: artist.name,
      lifespan: artist.lifespan,
      nationality: artist.nationality,
      description:
        artist.biography ??
        artist.description ??
        "Explore artworks and historical context in the museum archive.",
    }));
  }, [artistsQuery.data]);

  const combinedArtists = featuredAfewerk
    ? [featuredAfewerk, ...liveArtists]
    : liveArtists;

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="The Creators"
          title="Artists"
          description="Search thousands of artists from the Cleveland Museum of Art alongside our featured Ethiopian heritage archive."
        />

        <div className="mb-10 max-w-md">
          <label htmlFor="artist-search" className="sr-only">
            Search artists by name
          </label>

          <div className="relative flex items-center">
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 text-muted"
            />
            <input
              id="artist-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search any artist (e.g. Monet, Rembrandt, Picasso)..."
              className="w-full rounded-sm border border-border bg-surface py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted transition-colors focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {artistsQuery.isLoading && (
          <ArtworkGridSkeleton count={6} columns={3} />
        )}

        {artistsQuery.isError && (
          <ApiErrorState
            error={artistsQuery.error}
            onRetry={() => void artistsQuery.refetch()}
            isRetrying={artistsQuery.isRefetching}
          />
        )}

        {artistsQuery.isSuccess &&
          (combinedArtists.length === 0 ? (
            <EmptyState
              title="No matching artists"
              message="Try searching for another artist name."
            />
          ) : (
            <>
              <p className="mb-6 text-sm text-muted">
                Showing{" "}
                <strong className="text-foreground">
                  {combinedArtists.length}
                </strong>{" "}
                of{" "}
                <strong className="text-foreground">
                  {artistsQuery.data.total.toLocaleString()}
                </strong>{" "}
                artists
              </p>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {combinedArtists.map((artist) => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </>
          ))}
      </Container>
    </section>
  );
}
