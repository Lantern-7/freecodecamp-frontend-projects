
import { AlertCircle, RefreshCw } from "lucide-react";

import { getMuseumErrorMessage } from "../../services/museum/museum.errors";

interface ApiErrorStateProps {
  error: unknown;
  onRetry?: () => void;
  isRetrying?: boolean;
}

export function ApiErrorState({
  error,
  onRetry,
  isRetrying = false,
}: ApiErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-surface-raised text-accent">
        <AlertCircle size={26} strokeWidth={1.5} aria-hidden="true" />
      </div>

      <h2 className="font-serif text-2xl text-foreground">
        Unable to load museum data
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-muted">
        {getMuseumErrorMessage(error)}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="mt-7 inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-[#c9ad78] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <RefreshCw
            size={16}
            className={isRetrying ? "animate-spin" : ""}
            aria-hidden="true"
          />
          {isRetrying ? "Retrying..." : "Try again"}
        </button>
      )}
    </div>
  );
}
