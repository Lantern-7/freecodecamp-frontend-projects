
interface ArtworkGridSkeletonProps {
  count?: number;
  columns?: 2 | 3 | 4;
}

export function ArtworkGridSkeleton({
  count = 6,
  columns = 3,
}: ArtworkGridSkeletonProps) {
  const columnClasses = {
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <div
      aria-label="Loading artworks"
      aria-busy="true"
      className={`grid ${columnClasses[columns]} gap-x-5 gap-y-10`}
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="min-w-0 animate-pulse">
          <div className="aspect-[4/5] bg-surface-raised" />

          <div className="space-y-3 pt-4">
            <div className="h-3 w-1/3 bg-surface-raised" />
            <div className="h-5 w-4/5 bg-surface-raised" />
            <div className="h-3 w-1/2 bg-surface-raised" />
            <div className="h-3 w-1/4 bg-surface-raised" />
          </div>
        </div>
      ))}
    </div>
  );
}
