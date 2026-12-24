
import { Link } from "react-router";
import { Container } from "../components/ui/Container";

export function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] items-center py-20">
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Error 404
        </p>

        <h1 className="mt-4 font-serif text-4xl text-foreground sm:text-6xl">
          Page not found
        </h1>

        <p className="mt-5 max-w-lg text-sm leading-7 text-muted">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
            to="/"
            className="mt-8 inline-flex items-center justify-center rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-[#c9ad78]"
            >
            Return to Home
        </Link>
      </Container>
    </section>
  );
}
