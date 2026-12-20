import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

export interface GalleryImageItem {
  src: string;
  caption: string;
  isPlaceholder?: boolean;
  mediaType?: "image" | "video";
  poster?: string;
}

interface MultiImageGalleryProps {
  images: GalleryImageItem[];
  altPrefix: string;
}

export function MultiImageGallery({ images, altPrefix }: MultiImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];

  if (!activeImage) return null;

  const hasMultiple = images.length > 1;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % images.length);

  const handlePointerDown = (clientX: number) => {
    pointerStartX.current = clientX;
  };

  const handlePointerEnd = (clientX: number) => {
    if (pointerStartX.current === null || !hasMultiple) return;
    const delta = clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <div
      className="relative h-80 touch-pan-y overflow-hidden rounded-2xl border border-ink/20 bg-secondary/45 select-none md:h-[22rem]"
      onPointerDown={(e) => handlePointerDown(e.clientX)}
      onPointerUp={(e) => handlePointerEnd(e.clientX)}
      onPointerCancel={() => {
        pointerStartX.current = null;
      }}
    >
      {/* Ambient blurred backdrop so portrait, square & landscape sizes all look balanced */}
      {activeImage.mediaType === "video" ? (
        activeImage.poster ? (
          <img
            src={activeImage.poster}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-secondary/60"
          />
        )
      ) : (
        <img
          src={activeImage.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
        />
      )}

      {/* Sharp centered image preserving full aspect ratio without cropping */}
      <div className="relative flex h-full w-full items-center justify-center p-3 pb-12">
        {activeImage.mediaType === "video" ? (
          <video
            key={activeImage.src}
            src={activeImage.src}
            poster={activeImage.poster}
            aria-label={`${altPrefix} — ${activeImage.caption}`}
            controls
            playsInline
            preload="metadata"
            className="h-full max-h-full max-w-full rounded-lg object-contain shadow-sm"
          />
        ) : (
          <img
            src={activeImage.src}
            alt={`${altPrefix} — ${activeImage.caption}`}
            loading="lazy"
            draggable={false}
            className="max-h-full max-w-full rounded-lg object-contain shadow-sm"
          />
        )}
      </div>

      {hasMultiple ? (
        <>
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md border border-ink/25 bg-background/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground backdrop-blur-sm">
            <Images className="h-3 w-3 text-petal" />
            <span>
              {safeIndex + 1} / {images.length}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Gambar sebelumnya"
            className="no-print absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-ink/25 bg-background/95 text-foreground shadow-sm transition hover:bg-primary"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Gambar berikutnya"
            className="no-print absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-ink/25 bg-background/95 text-foreground shadow-sm transition hover:bg-primary"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      ) : null}

      <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md border border-ink/20 bg-background/92 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur-sm">
          {activeImage.caption}
        </span>
      </div>
    </div>
  );
}
