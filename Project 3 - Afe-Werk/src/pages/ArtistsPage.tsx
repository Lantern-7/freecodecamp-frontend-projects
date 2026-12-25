import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { ArtistCard } from "../components/common/ArtistCard";
import { EmptyState } from "../components/common/EmptyState";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ARTISTS_CATALOG } from "../features/artists/data/artistsData";

export default function ArtistsPage() {
  const [search, setSearch] = useState("");

  const filteredArtists = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) {
      return ARTISTS_CATALOG;
    }

    return ARTISTS_CATALOG.filter(
      (artist) =>
        artist.name.toLowerCase().includes(term) ||
        (artist.nationality?.toLowerCase().includes(term) ?? false) ||
        artist.movements.some((m) => m.toLowerCase().includes(term)),
    );
  }, [search]);

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="The Creators"
          title="Artists"
          description="Discover the lives, movements, and enduring works of artists from Ethiopia and around the world."
        />

        <div className="mb-10 max-w-md">
          <label htmlFor="artist-search" className="sr-only">
            Search artists by name, nationality, or movement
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
              placeholder="Filter by name, nationality, or movement..."
              className="w-full rounded-sm border border-border bg-surface py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted transition-colors focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {filteredArtists.length === 0 ? (
          <EmptyState
            title="No matching artists"
            message="Try searching for another artist name, nationality, or artistic movement."
          />
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArtists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}