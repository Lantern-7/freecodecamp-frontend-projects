
import { Container } from "../components/ui/Container";

interface PagePlaceholderProps {
  title: string;
  description: string;
}

export function PagePlaceholder({
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <section className="flex min-h-[65vh] items-center py-20">
      <Container>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          AFE-WERK / The Digital Museum of Art
        </p>

        <h1 className="font-serif text-4xl text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      </Container>
    </section>
  );
}
