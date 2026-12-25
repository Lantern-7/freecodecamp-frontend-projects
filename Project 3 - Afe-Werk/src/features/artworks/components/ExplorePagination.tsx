import { ChevronLeft, ChevronRight } from "lucide-react";

interface ExplorePaginationProps {
  currentPage: number;
  totalResults: number;
  pageSize: number;
  isFetching: boolean;
  onPageChange: (nextPage: number) => void;
}

export function ExplorePagination({
  currentPage,
  totalResults,
  pageSize,
  isFetching,
  onPageChange,
}: ExplorePaginationProps) {
  // The Met API caps accessible search windows at 10,000 items.
  const cappedTotal = Math.min(totalResults, 10_000);
  const totalPages = Math.max(1, Math.ceil(cappedTotal / pageSize));

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Artwork results pagination"
      className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row"
    >
      <p className="text-sm text-muted">
        Page{" "}
        <span className="font-semibold text-foreground">{currentPage}</span>{" "}
        of{" "}
        <span className="font-semibold text-foreground">{totalPages}</span>
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isFetching}
          className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={16} aria-hidden="true" />
          Previous
        </button>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || isFetching}
          className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}