
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Eye,
  GalleryVerticalEnd,
} from "lucide-react";
import { Link } from "react-router";

import { ArtworkCard } from "../components/common/ArtworkCard";
import { ArtistCard } from "../components/common/ArtistCard";

import {
  curatedExhibitions,
  featuredArtworks,
  featuredMovements,
  popularArtists,
} from "../data/homepageContent";

function SectionIntro({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </p>

        <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
          {title}
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
          {description}
        </p>
      </div>

      {href && linkLabel && (
        <Link
          to={href}
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-foreground"
        >
          {linkLabel}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full border border-accent/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 -z-10 h-[28rem] w-[28rem] rounded-full border border-accent/10"
      />

      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-8 bg-accent" />
            A digital museum of art
          </p>

          <h1 className="font-serif text-5xl leading-[1.1] text-foreground sm:text-6xl lg:text-7xl">
            Discover art.
            <br />
            Explore history.
            <br />
            <span className="italic text-accent">Experience culture.</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-muted">
            Enter a world of artistic expression. Explore remarkable artworks,
            discover the people behind them, and follow the movements that
            shaped the history of art.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/explore"
              className="inline-flex items-center gap-3 bg-accent px-6 py-4 text-sm font-semibold text-background transition-colors hover:bg-[#c9ad78]"
            >
              Explore the collection
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-border px-6 py-4 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Discover AFE-WERK
            </Link>
          </div>

          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-7">
            <div>
              <p className="font-serif text-2xl text-foreground">Art</p>
              <p className="mt-1 text-xs text-muted">Across generations</p>
            </div>

            <div>
              <p className="font-serif text-2xl text-foreground">History</p>
              <p className="mt-1 text-xs text-muted">Across civilizations</p>
            </div>

            <div>
              <p className="font-serif text-2xl text-foreground">Culture</p>
              <p className="mt-1 text-xs text-muted">Across the world</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden border border-accent/30 bg-surface">
            <div
              aria-hidden="true"
              className="absolute inset-5 border border-accent/20"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(184,155,98,0.22),transparent_65%)]"
            />

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[65%] w-[55%] -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] border border-accent/50 bg-gradient-to-br from-[#8c7047] via-[#443b30] to-[#171717] shadow-2xl"
            >
              <div className="absolute inset-3 border border-[#e4c994]/30" />

              <div className="absolute left-[18%] top-[18%] h-[55%] w-[64%] rounded-t-full bg-gradient-to-b from-[#c5a875]/70 via-[#756044]/50 to-transparent" />

              <div className="absolute bottom-[12%] left-[15%] right-[15%] h-px bg-[#e4c994]/50" />
            </div>

            <div className="absolute bottom-10 left-0 right-0 text-center">
              <p className="font-serif text-2xl italic text-[#f5f0e8]">
                The beauty of art
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#d4c3a1]">
                A world of expression
              </p>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 hidden border border-border bg-surface px-5 py-4 sm:block">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              A place for discovery
            </p>
            <p className="mt-1 font-serif text-lg text-foreground">
              Art has no boundaries.
            </p>
          </div>

          <div className="absolute -right-4 top-10 hidden h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-background text-accent sm:flex">
            <GalleryVerticalEnd size={30} strokeWidth={1} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedArtworksSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionIntro
          eyebrow="The collection"
          title="Artworks worth discovering"
          description="Explore selected works that represent different artistic traditions, periods, and ways of seeing the world."
          href="/explore"
          linkLabel="View all artworks"
        />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredArtworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DailyMasterpieceSection() {
  return (
    <section className="border-y border-border bg-surface py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="relative mx-auto w-full max-w-lg">
          <div className="relative aspect-[5/4] overflow-hidden border border-accent/20 bg-[#29251f]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_45%_40%,rgba(184,155,98,0.25),transparent_65%)]"
            />

            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[12%] right-[12%] top-[15%] border border-accent/30 bg-gradient-to-br from-[#8b7450] via-[#423a30] to-[#1b1a18]"
            />

            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[40%] h-[38%] w-[30%] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[#d1b78a]/60 to-[#66543b]/20"
            />

            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="font-serif text-2xl italic text-[#f5f0e8]">
                A closer look at art
              </p>
            </div>
          </div>

          <div className="absolute -left-4 -top-4 border border-accent/30 bg-background px-4 py-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-accent">
              Daily selection
            </p>
          </div>
        </div>

        <div className="max-w-xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Take a moment
          </p>

          <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Every artwork has a story.
          </h2>

          <p className="mt-6 text-sm leading-8 text-muted">
            Art is more than what we see. It carries ideas, memories, emotions,
            and the history of the people who created it. Take time to look
            closer and discover the meaning behind each work.
          </p>

          <div className="mt-8 border-l border-accent pl-5">
            <p className="font-serif text-xl text-foreground">
              Look beyond the surface.
            </p>
            <p className="mt-2 text-sm text-muted">
              Discover the stories that make art meaningful.
            </p>
          </div>

          <Link
            to="/explore"
            className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-accent transition-colors hover:text-foreground"
          >
            Explore the collection
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PopularArtistsSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionIntro
          eyebrow="The creators"
          title="Meet the artists"
          description="Discover the individuals whose ideas, techniques, and creative visions have influenced the world of art."
          href="/artists"
          linkLabel="Explore all artists"
        />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {popularArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArtMovementsSection() {
  return (
    <section className="border-y border-border bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionIntro
          eyebrow="Art through time"
          title="Explore artistic movements"
          description="Understand how new ideas and changing perspectives shaped the visual language of different periods."
          href="/movements"
          linkLabel="Discover movements"
        />

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          {featuredMovements.map((movement) => (
            <Link
              key={movement.id}
              to={`/movements/${movement.id}`}
              className="group flex min-h-64 flex-col justify-between bg-background p-7 transition-colors hover:bg-surface-raised sm:p-9"
            >
              <div className="flex items-start justify-between">
                <span className="font-serif text-3xl text-accent/70">
                  {movement.number}
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                  {movement.period}
                </p>
                <h3 className="font-serif text-2xl text-foreground sm:text-3xl">
                  {movement.name}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted">
                  {movement.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExhibitionsSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionIntro
          eyebrow="Curated experiences"
          title="Explore curated exhibitions"
          description="Follow a theme, discover connections between artworks, and experience art through a carefully selected journey."
          href="/exhibitions"
          linkLabel="View exhibitions"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {curatedExhibitions.map((exhibition) => (
            <article
              key={exhibition.id}
              className="group flex min-h-80 flex-col justify-between border border-border bg-surface p-7 transition-colors hover:border-accent/50 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.2em] text-accent">
                  EXHIBITION {exhibition.number}
                </span>
                <Eye
                  size={19}
                  className="text-muted transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-12">
                <p className="text-xs text-muted">{exhibition.category}</p>
                <h3 className="mt-3 font-serif text-2xl text-foreground">
                  {exhibition.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {exhibition.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                <span className="text-xs text-muted">
                  {exhibition.artworkCount}
                </span>

                <Link
                  to={`/exhibitions/${exhibition.id}`}
                  aria-label={`Explore ${exhibition.title}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-foreground"
                >
                  Explore
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCallToAction() {
  return (
    <section className="border-t border-border bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Compass
          size={32}
          strokeWidth={1}
          className="mx-auto text-accent"
          aria-hidden="true"
        />

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Your journey starts here
        </p>

        <h2 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          There is always more to discover.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-muted">
          Explore remarkable artworks, learn about influential artists, and
          discover the history behind the world's artistic traditions.
        </p>

        <Link
          to="/explore"
          className="mt-9 inline-flex items-center gap-3 bg-accent px-7 py-4 text-sm font-semibold text-background transition-colors hover:bg-[#c9ad78]"
        >
          Begin exploring
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedArtworksSection />
      <DailyMasterpieceSection />
      <PopularArtistsSection />
      <ArtMovementsSection />
      <ExhibitionsSection />
      <FinalCallToAction />
    </>
  );
}
