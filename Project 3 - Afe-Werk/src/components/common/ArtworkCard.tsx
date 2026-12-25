import { Link } from "react-router";
import { ImageOff } from "lucide-react";
import type { ArtworkSummary } from "../../types/artwork";

interface ArtworkCardProps {
  artwork: ArtworkSummary;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <article className="group min-w-0">
      <Link
        to={`/artworks/${encodeURIComponent(artwork.id)}`}
        className="block focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-raised">
          {/* Image fallback remains visible behind the image. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-raised via-surface to-[#171717] text-muted"
          >
            <ImageOff size={30} strokeWidth={1} />
            <span className="text-xs uppercase tracking-[0.2em]">
              Image unavailable
            </span>
          </div>

          {artwork.imageUrl && (
            <img
              src={artwork.imageUrl}
              alt={artwork.imageAlt || artwork.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}

          {artwork.isPublicDomain && (
            <span className="absolute right-3 top-3 z-20 bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
              Public domain
            </span>
          )}
        </div>

        <div className="pt-4">
          {artwork.classification && (
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              {artwork.classification}
            </p>
          )}

          <h3 className="mt-2 font-serif text-xl text-foreground transition-colors group-hover:text-accent">
            {artwork.title}
          </h3>

          <p className="mt-2 text-sm text-muted">
            {artwork.artistName}
          </p>

          <p className="mt-1 text-xs text-muted">
            {artwork.date}
          </p>
        </div>
      </Link>
    </article>
  );
}
