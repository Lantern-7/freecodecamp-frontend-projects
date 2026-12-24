
import { ArtworkCard } from "./ArtworkCard";
import { EmptyState } from "./EmptyState";
import type { ArtworkSummary } from "../../types/artwork";

interface ArtworkGridProps {
  artworks: ArtworkSummary[];
  columns?: 2 | 3 | 4;
  emptyMessage?: string;
}

const columnStyles = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function ArtworkGrid({
  artworks,
  columns = 4,
  emptyMessage = "No artworks are available right now.",
}: ArtworkGridProps) {
  if (artworks.length === 0) {
    return <EmptyState message={emptyMessage} />;
  }

  return (
    <div
      className={`grid grid-cols-1 gap-x-6 gap-y-10 ${columnStyles[columns]}`}
    >
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.id} artwork={artwork} />
      ))}
    </div>
  );
}
