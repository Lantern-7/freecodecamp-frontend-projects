
interface EmptyStateProps {
  title?: string;
  message: string;
}

export function EmptyState({
  title = "Nothing to display",
  message,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center border border-dashed border-border px-6 py-12 text-center">
      <h3 className="font-serif text-xl text-foreground">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-muted">
        {message}
      </p>
    </div>
  );
}
