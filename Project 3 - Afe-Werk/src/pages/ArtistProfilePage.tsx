import { useMemo } from "react";
import { ArrowLeft, MapPin } from "lucide-react";
import { Link, useParams } from "react-router";

import { ApiErrorState } from "../components/common/ApiErrorState";
import { ArtworkGrid } from "../components/common/ArtworkGrid";
import { ArtworkGridSkeleton } from "../components/common/ArtworkGridSkeleton";
import { Container } from "../components/ui/Container";
import { getArtistById } from "../features/artists/data/artistsData";
import { toArtworkSummary } from "../features/artworks/utils/toArtworkSummary";
import { useArtworkSearch } from "../services/museum/queries";

export default function ArtistProfilePage() {
  const { artistId } = useParams<{ artistId: string }>();
  const artist = getArtistById(artistId);
  const hasMetQuery = Boolean(artist?.metQuery?.trim());

  const worksQuery = useArtworkSearch({
    q: artist?.metQuery ?? "",
    limit: 6,
    artistOrCulture: true,
    hasImages: true,
    onlyWithImages: true,
  });

  const artworkSummaries = useMemo(
    () => (worksQuery.data ? worksQuery.data.artworks.map(toArtworkSummary) : []),
    [worksQuery.data],
  );

  if (!artist) {
    return (
      <section className="py-16">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Artist Directory
          </p>
          <h1 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">
            Artist not found
          </h1>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            We could not find a profile for this artist in our directory.
          </p>
          <Link
            to="/artists"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-[#c9ad78]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Browse all artists
          </Link>
        </Container>
      </section>
    );
  }

  const initials = artist.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Link
          to="/artists"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Artists
        </Link>

        {/* Artist Header & Biography */}
        <div className="grid grid-cols-1 gap-10 border-b border-border pb-14 lg:grid-cols-[280px_1fr] lg:items-start">
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-surface-raised">
            <div className="flex h-full items-center justify-center">
              <span className="font-serif text-6xl text-accent">
                {initials}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              {artist.nationality}
              {artist.lifespan ? ` · ${artist.lifespan}` : ""}
            </p>

            <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">
              {artist.name}
            </h1>

            <div className="mt-5 flex flex-wrap gap-2">
              {artist.movements.map((movement) => (
                <Link
                  key={movement}
                  to={`/movements/${encodeURIComponent(movement.toLowerCase().replace(/\s+/g, "-"))}`}
                  className="rounded-sm border border-border bg-surface px-3 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {movement}
                </Link>
              ))}
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-8 text-muted">
              {artist.biography}
            </p>

            <div className="mt-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Notable Works
              </h2>
              <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-foreground">
                {artist.notableWorks.map((work) => (
                  <li key={work}>{work}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Curated Signature Works (for artists outside The Met's open-access holdings) */}
        {artist.curatedWorks && artist.curatedWorks.length > 0 && (
          <div className="border-b border-border py-14">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Curated Archive
              </p>
              <h2 className="mt-2 font-serif text-2xl text-foreground sm:text-3xl">
                Signature Works & Cultural Legacy
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {artist.curatedWorks.map((work) => (
                <article
                  key={work.title}
                  className="flex flex-col justify-between border border-border bg-surface p-6"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      {work.date}
                    </p>
                    <h3 className="mt-2 font-serif text-xl text-foreground">
                      {work.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted">{work.medium}</p>
                    <p className="mt-4 text-sm leading-6 text-muted">
                      {work.description}
                    </p>
                  </div>

                  <p className="mt-6 flex items-center gap-1.5 border-t border-border pt-4 text-xs text-muted">
                    <MapPin size={13} className="shrink-0 text-accent" aria-hidden="true" />
                    {work.location}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Live Museum Artworks (only shown when The Met holds works by this artist) */}
        {hasMetQuery && (
          <div className="pt-14">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                The Met Collection
              </p>
              <h2 className="mt-2 font-serif text-2xl text-foreground sm:text-3xl">
                Works in The Met Museum
              </h2>
            </div>

            {worksQuery.isLoading && <ArtworkGridSkeleton count={6} columns={3} />}

            {worksQuery.isError && (
              <ApiErrorState
                error={worksQuery.error}
                onRetry={() => void worksQuery.refetch()}
                isRetrying={worksQuery.isRefetching}
              />
            )}

            {worksQuery.isSuccess && (
              <ArtworkGrid
                artworks={artworkSummaries}
                columns={3}
                emptyMessage="No related works were returned from The Met collection for this artist."
              />
            )}
          </div>
        )}
      </Container>
    </section>
  );
}