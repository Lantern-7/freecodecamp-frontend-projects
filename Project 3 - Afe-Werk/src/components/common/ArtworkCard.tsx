
import { Link } from "react-router";
import { Card } from "../ui/Card";
import type { ArtworkSummary } from "../../types/artwork";

interface ArtworkCardProps {
  artwork: ArtworkSummary;
  className?: string;
}

export function ArtworkCard({
  artwork,
  className = "",
}: ArtworkCardProps) {
  return (
    <Link
      to={`/artworks/${encodeURIComponent(artwork.id)}`}
      className={`group block min-w-0 ${className}`}
      aria-label={`View ${artwork.title} by ${artwork.artistName}`}
    >
      <Card
        interactive
        className="h-full border-transparent bg-transparent"
      >
        {/* Artwork image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-raised">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="font-serif text-2xl text-muted">
              AFE-WERK
            </span>
          </div>

          {artwork.imageUrl && (
            <img
                src={artwork.imageUrl}
                alt={artwork.imageAlt || artwork.title}
                loading="lazy"
                className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(event) => {
                event.currentTarget.style.display = "none";
                }}
            />
            )}

          {artwork.isPublicDomain && (
            <span className="absolute right-3 top-3 z-20 bg-background/90 px-2 py-1 text-[10px] uppercase tracking-wider text-accent">
              Public Domain
            </span>
          )}
        </div>

        {/* Artwork information */}
        <div className="pt-4">
          <h3 className="truncate font-serif text-lg text-foreground transition-colors group-hover:text-accent">
            {artwork.title}
          </h3>

          <p className="mt-1 text-sm text-muted">
            {artwork.artistName}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-muted">
              {artwork.date}
            </span>

            {artwork.museum && (
              <span className="text-xs text-muted">
                {artwork.museum}
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
