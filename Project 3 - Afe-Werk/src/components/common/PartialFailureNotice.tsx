
import { AlertTriangle } from "lucide-react";

interface PartialFailureNoticeProps {
  failedCount: number;
}

export function PartialFailureNotice({
  failedCount,
}: PartialFailureNoticeProps) {
  if (failedCount <= 0) {
    return null;
  }

  return (
    <div
      role="status"
      className="mb-6 flex items-start gap-3 border border-border bg-surface px-4 py-4"
    >
      <AlertTriangle
        size={19}
        className="mt-0.5 shrink-0 text-accent"
        aria-hidden="true"
      />

      <p className="text-sm leading-6 text-muted">
        {failedCount} {failedCount === 1 ? "artwork could" : "artworks could"} not be loaded.
        The remaining results are displayed.
      </p>
    </div>
  );
}
