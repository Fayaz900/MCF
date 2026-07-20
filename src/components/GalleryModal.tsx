"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/data/content";

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  initialIndex?: number;
}

export function GalleryModal({
  item,
  onClose,
  initialIndex = 0,
}: GalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const modalRef = useRef<HTMLDivElement>(null);

  const images = item?.images ?? [];
  const hasImages = images.length > 0;

  useEffect(() => {
    if (item) {
      setActiveIndex(initialIndex);
    }
  }, [item, initialIndex]);

  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  const handleNext = useCallback(() => {
    if (!hasImages) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [hasImages, images.length]);

  const handlePrev = useCallback(() => {
    if (!hasImages) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [hasImages, images.length]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (hasImages) {
        if (e.key === "ArrowLeft") {
          handlePrev();
        } else if (e.key === "ArrowRight") {
          handleNext();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, hasImages, onClose, handleNext, handlePrev]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  if (!item) return null;

  const currentImage = images[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-mcf-navy/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery viewer"
    >
      <div
        ref={modalRef}
        className="flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-mcf-navy/8 px-5 py-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-mcf-green">
              Gallery
            </p>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-foreground/75">
              {item.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-mcf-navy/70 transition hover:bg-mcf-navy/5 hover:text-mcf-navy"
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col">
          {hasImages && currentImage ? (
            <>
              <div className="relative flex min-h-[240px] flex-1 items-center justify-center bg-mcf-navy/5 px-3 py-4 sm:min-h-[420px] sm:px-6">
                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 z-10 rounded-full bg-white/95 p-2 text-mcf-navy shadow-md transition hover:bg-white sm:left-5"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                )}

                <div className="relative aspect-4/3 w-full max-w-4xl overflow-hidden rounded-2xl bg-black/5">
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    priority
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 80vw"
                  />
                </div>

                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 z-10 rounded-full bg-white/95 p-2 text-mcf-navy shadow-md transition hover:bg-white sm:right-5"
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-mcf-navy/8 px-5 py-3 sm:px-6">
                <p className="text-sm text-foreground/70">{currentImage.alt}</p>
                {images.length > 1 && (
                  <span className="shrink-0 text-sm font-medium text-mcf-navy">
                    {activeIndex + 1} / {images.length}
                  </span>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto border-t border-mcf-navy/8 px-5 py-4 sm:px-6">
                  {images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        idx === activeIndex
                          ? "border-mcf-green"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center px-6 py-16 text-sm text-foreground/60">
              No images available for this event.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
