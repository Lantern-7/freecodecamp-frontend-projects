import { useState } from "react";
import { ArrowLeft, ExternalLink, Maximize2 } from "lucide-react";
import { Link, useParams } from "react-router";

import { ApiErrorState } from "../components/common/ApiErrorState";
import { ExpandableText } from "../components/common/ExpandableText";
import { Container } from "../components/ui/Container";
import { ArtworkMetadataList } from "../features/artworks/components/ArtworkMetadataList";
import { ArtworkViewerModal } from "../features/artworks/components/ArtworkViewerModal";
import { useArtwork } from "../services/museum/queries";

function ArtworkDetailSkeleton() {
  return (
    <div
      aria-label="Loading artwork details"
      aria-busy="true"
      className="grid animate-pulse grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr]"
    >
      <div className="aspect-[4/5] bg-surface-raised" />
      <div className="space-y-5">
        <div className="h-3 w-32 bg-surface-raised" />
        <div className="h-10 w-4/5 bg-surface-raised" />
        <div className="h-5 w-1/2 bg-surface-raised" />
        <div className="space-y-3 pt-6">
          <div className="h-10 bg-surface-raised" />
          <div className="h-10 bg-surface-raised" />
          <div className="h-10 bg-surface-raised" />
          <div className="h-10 bg-surface-raised" />
        </div>
      </div>
    </div>
  );
}

export default function ArtworkDetailPage() {
  const { artworkId } = useParams<{ artworkId: string }>();
  const artworkQuery = useArtwork(artworkId);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Link
          to="/explore"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Explore
        </Link>

        {artworkQuery.isLoading && <ArtworkDetailSkeleton />}

        {artworkQuery.isError && (
          <ApiErrorState
            error={artworkQuery.error}
            onRetry={() => void artworkQuery.refetch()}
            isRetrying={artworkQuery.isRefetching}
          />
        )}

        {artworkQuery.isSuccess && (
          <ArtworkDetailContent
            artwork={artworkQuery.data}
            selectedImage={selectedImage}
            onSelectImage={setSelectedImage}
            isViewerOpen={isViewerOpen}
            onOpenViewer={() => setIsViewerOpen(true)}
            onCloseViewer={() => setIsViewerOpen(false)}
          />
        )}
      </Container>
    </section>
  );
}

function ArtworkDetailContent({
  artwork,
  selectedImage,
  onSelectImage,
  isViewerOpen,
  onOpenViewer,
  onCloseViewer,
}: {
  artwork: NonNullable<ReturnType<typeof useArtwork>["data"]>;
  selectedImage: string | null;
  onSelectImage: (url: string) => void;
  isViewerOpen: boolean;
  onOpenViewer: () => void;
  onCloseViewer: () => void;
}) {
  const galleryImages = [
    ...(artwork.imageUrl ? [artwork.imageUrl] : []),
    ...artwork.additionalImages,
  ];
  const activeImage =
    selectedImage && galleryImages.includes(selectedImage)
      ? selectedImage
      : galleryImages[0];

  return (
    <>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        {/* Artwork Image & Gallery Strip */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-surface">
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="font-serif text-2xl text-muted">
                Image unavailable
              </span>
            </div>

            {activeImage && (
              <button
                type="button"
                onClick={onOpenViewer}
                aria-label={`Open ${artwork.title} in fullscreen viewer`}
                className="relative z-10 block h-full w-full cursor-zoom-in"
              >
                <img
                  src={activeImage}
                  alt={artwork.title}
                  className="h-full w-full object-contain p-4"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </button>
            )}

            {artwork.isPublicDomain && (
              <span className="absolute right-4 top-4 z-20 bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                Public Domain
              </span>
            )}
          </div>

          {galleryImages.length > 1 && (
            <div aria-label="Artwork views" className="flex flex-wrap gap-3">
              {galleryImages.map((imageUrl, index) => {
                const isSelected = imageUrl === activeImage;

                return (
                  <button
                    key={imageUrl}
                    type="button"
                    onClick={() => onSelectImage(imageUrl)}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={isSelected}
                    className={`h-16 w-16 overflow-hidden border bg-surface transition-colors ${
                      isSelected
                        ? "border-accent"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imageUrl}
                      alt={`${artwork.title} view ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Artwork Placard & Metadata */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              {artwork.classification || artwork.department || "Museum Artwork"}
            </p>

            {artwork.isHighlight && (
              <span className="border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                Museum Highlight
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-3xl leading-tight text-foreground sm:text-5xl">
            {artwork.title}
          </h1>

          <p className="mt-4 text-lg text-foreground">{artwork.artistName}</p>
          {artwork.artistBio && (
            <p className="mt-1 text-sm text-muted">{artwork.artistBio}</p>
          )}

          {artwork.description && (
            <ExpandableText
              text={artwork.description}
              chunkSize={320}
              className="mt-5"
            />
          )}

          <div className="mt-8">
            <ArtworkMetadataList artwork={artwork} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {activeImage && (
              <button
                type="button"
                onClick={onOpenViewer}
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-[#c9ad78]"
              >
                <Maximize2 size={16} aria-hidden="true" />
                Open Fullscreen Viewer
              </button>
            )}

            {artwork.source.artworkUrl && (
              <a
                href={artwork.source.artworkUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                View at {artwork.source.museumName}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      {activeImage && (
        <ArtworkViewerModal
          isOpen={isViewerOpen}
          onClose={onCloseViewer}
          title={artwork.title}
          artistName={artwork.artistName}
          date={artwork.date}
          images={galleryImages}
          activeImage={activeImage}
          onSelectImage={onSelectImage}
        />
      )}
    </>
  );
}