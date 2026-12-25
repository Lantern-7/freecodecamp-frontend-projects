
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Card } from "../ui/Card";
import { useArtistPortrait } from "../../services/museum/queries";
import type { ArtistSummary } from "../../types/artist";

interface ArtistCardProps {
  artist: ArtistSummary;
}

export function ArtistCard({ artist }: ArtistCardProps) {
  const portraitQuery = useArtistPortrait(artist.name, !artist.imageUrl);
  const resolvedImageUrl = artist.imageUrl ?? portraitQuery.data ?? undefined;

  const initials = artist.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  const metaLine = [artist.nationality, artist.lifespan]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      to={`/artists/${encodeURIComponent(artist.id)}`}
      className="group block h-full"
      aria-label={`View profile of ${artist.name}`}
    >
      <Card
        interactive
        className="flex h-full flex-col transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-surface-raised"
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

          {resolvedImageUrl && (
            <img
              src={resolvedImageUrl}
              alt={artist.imageAlt || artist.name}
              loading="lazy"
              className="relative z-10 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            {metaLine && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                {metaLine}
              </p>
            )}

            <h3 className="mt-2 font-serif text-xl text-foreground transition-colors group-hover:text-accent">
              {artist.name}
            </h3>

            <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
              {artist.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs font-medium text-muted transition-colors group-hover:text-foreground">
            <span>View artist profile</span>
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </div>
        </div>
      </Card>
    </Link>
  );
}
