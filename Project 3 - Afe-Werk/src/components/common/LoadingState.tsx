
interface LoadingStateProps {
  message?: string;
}

export function LoadingState({
  message = "Loading collection...",
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-48 flex-col items-center justify-center gap-4 text-muted"
    >
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent"
      />

      <p className="text-sm">{message}</p>
    </div>
  );
}
