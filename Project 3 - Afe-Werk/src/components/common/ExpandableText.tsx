import { useMemo, useState } from "react";

interface ExpandableTextProps {
  text: string;
  chunkSize?: number;
  className?: string;
}

export function ExpandableText({
  text,
  chunkSize = 400,
  className = "",
}: ExpandableTextProps) {
  const [visibleLength, setVisibleLength] = useState(chunkSize);
  const isLong = text.length > chunkSize;
  const hasMore = visibleLength < text.length;

  const displayedText = useMemo(() => {
    if (!hasMore) {
      return text;
    }

    const slice = text.slice(0, visibleLength);
    const lastSpace = slice.lastIndexOf(" ");
    return `${lastSpace > 0 ? slice.slice(0, lastSpace) : slice}...`;
  }, [text, visibleLength, hasMore]);

  return (
    <div className={className}>
      <p className="text-sm leading-7 text-muted">{displayedText}</p>

      {isLong && (
        <div className="mt-3 flex items-center gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleLength((prev) => prev + chunkSize)}
              className="text-xs font-semibold uppercase tracking-[0.15em] text-accent transition-colors hover:text-foreground"
            >
              Read more
            </button>
          )}

          {visibleLength > chunkSize && (
            <button
              type="button"
              onClick={() => setVisibleLength(chunkSize)}
              className="text-xs font-semibold uppercase tracking-[0.15em] text-muted transition-colors hover:text-foreground"
            >
              Show less
            </button>
          )}
        </div>
      )}
    </div>
  );
}
