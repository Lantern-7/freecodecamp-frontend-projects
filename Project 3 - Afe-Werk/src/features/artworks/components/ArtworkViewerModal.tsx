import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface ArtworkViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  artistName: string;
  date: string;
  images: string[];
  activeImage: string;
  onSelectImage: (url: string) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export function ArtworkViewerModal({
  isOpen,
  onClose,
  title,
  artistName,
  date,
  images,
  activeImage,
  onSelectImage,
}: ArtworkViewerModalProps) {
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const panStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const currentIndex = Math.max(0, images.indexOf(activeImage));
  const hasMultipleImages = images.length > 1;

  const resetTransform = () => {
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2)));
      if (next === MIN_ZOOM) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const handlePrevImage = () => {
    if (!hasMultipleImages) return;
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    resetTransform();
    onSelectImage(images[prevIndex]);
  };

  const handleNextImage = () => {
    if (!hasMultipleImages) return;
    const nextIndex = (currentIndex + 1) % images.length;
    resetTransform();
    onSelectImage(images[nextIndex]);
  };

  useEffect(() => {
    if (!isOpen) {
      resetTransform();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "+" || event.key === "=") {
        handleZoomIn();
      } else if (event.key === "-") {
        handleZoomOut();
      } else if (event.key === "0") {
        resetTransform();
      } else if (event.key === "ArrowLeft" && hasMultipleImages) {
        handlePrevImage();
      } else if (event.key === "ArrowRight" && hasMultipleImages) {
        handleNextImage();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, hasMultipleImages]);

  if (!isOpen) {
    return null;
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (zoom <= MIN_ZOOM) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    panStartRef.current = pan;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging || !dragStartRef.current) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    setPan({
      x: panStartRef.current.x + dx,
      y: panStartRef.current.y + dy,
    });
  }

  function handlePointerUp() {
    setIsDragging(false);
    dragStartRef.current = null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-artwork-title"
      className="fixed inset-0 z-50 flex flex-col bg-neutral-950/95 backdrop-blur-sm"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-8">
        <div className="min-w-0">
          <h2
            id="viewer-artwork-title"
            className="truncate font-serif text-lg text-foreground sm:text-xl"
          >
            {title}
          </h2>
          <p className="truncate text-xs text-muted">
            {artistName} · {date}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            className="rounded-sm border border-border p-2 text-foreground transition-colors hover:border-accent disabled:opacity-40"
          >
            <ZoomOut size={17} aria-hidden="true" />
          </button>

          <span className="min-w-[3.2rem] text-center text-xs font-medium tabular-nums text-muted">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            className="rounded-sm border border-border p-2 text-foreground transition-colors hover:border-accent disabled:opacity-40"
          >
            <ZoomIn size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={resetTransform}
            disabled={zoom === MIN_ZOOM && pan.x === 0 && pan.y === 0}
            aria-label="Reset zoom"
            className="rounded-sm border border-border p-2 text-foreground transition-colors hover:border-accent disabled:opacity-40"
          >
            <RotateCcw size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close artwork viewer"
            className="ml-2 rounded-sm border border-border p-2 text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Canvas */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex flex-1 items-center justify-center overflow-hidden p-6 select-none ${
          zoom > MIN_ZOOM
            ? isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-default"
        }`}
      >
        <img
          src={activeImage}
          alt={title}
          draggable={false}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
          className="max-h-full max-w-full object-contain transition-transform duration-150 ease-out"
        />

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Previous artwork image"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/80 p-3 text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Next artwork image"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/80 p-3 text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Hint Bar */}
      <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted sm:px-8">
        <span>
          {zoom > MIN_ZOOM
            ? "Drag image to pan · Press 0 to reset"
            : "Use + / - to zoom · Press Esc to close"}
        </span>

        {hasMultipleImages && (
          <span>
            Image {currentIndex + 1} of {images.length}
          </span>
        )}
      </div>
    </div>
  );
}