
import { Link } from "react-router";
import { Card } from "../ui/Card";
import type { ArtistSummary } from "../../types/artist";

interface ArtistCardProps {
  artist: ArtistSummary;
}

export function ArtistCard({ artist }: ArtistCardProps) {
  const initials = artist.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <Link
      to={`/artists/${encodeURIComponent(artist.id)}`}
      className="group block"
      aria-label={`View profile of ${artist.name}`}
    >
      <Card
        interactive
        className="border-transparent bg-transparent"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-raised">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="font-serif text-4xl text-accent">
              {initials}
            </span>
          </div>

          {artist.imageUrl && (
            <img
              src={artist.imageUrl}
              alt={artist.imageAlt || artist.name}
              loading="lazy"
              className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}
        </div>

        <div className="pt-4">
          <h3 className="font-serif text-lg text-foreground transition-colors group-hover:text-accent">
            {artist.name}
          </h3>

          {artist.lifespan && (
            <p className="mt-1 text-xs text-muted">
              {artist.lifespan}
            </p>
          )}

          {artist.nationality && (
            <p className="mt-1 text-sm text-muted">
              {artist.nationality}
            </p>
          )}

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
            {artist.description}
          </p>
        </div>
      </Card>
    </Link>
  );
}
