"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  LayoutGrid,
  Maximize2,
} from "lucide-react";
import BrandText from "@/components/brand/BrandText";
import type { EventPhotoItem } from "@/types/content";

interface EventPhotoGalleryModalProps {
  isOpen: boolean;
  title: string;
  category?: string;
  photos: EventPhotoItem[];
  onClose: () => void;
}

/**
 * Reusable responsive event photo gallery modal with thumbnail grid and
 * fullscreen lightbox supporting keyboard navigation, mobile swipe, and
 * reduced-motion preferences. Mounts photos only while open to avoid eager
 * network fetches on initial page load.
 */
export default function EventPhotoGalleryModal({
  isOpen,
  title,
  category,
  photos,
  onClose,
}: EventPhotoGalleryModalProps) {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const hasPhotos = photos.length > 0;
  const activePhoto =
    selectedIndex !== null && photos[selectedIndex] ? photos[selectedIndex] : null;

  // Reset lightbox index whenever modal closes
  useEffect(() => {
    if (!isOpen) {
      setSelectedIndex(null);
    }
  }, [isOpen]);

  const showPrev = useCallback(() => {
    if (photos.length < 2) return;
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    if (photos.length < 2) return;
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % photos.length
    );
  }, [photos.length]);

  // Body scroll locking and focus setup while open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Focus lightbox close button when entering fullscreen view
  useEffect(() => {
    if (selectedIndex !== null) {
      const focusTimer = window.setTimeout(() => {
        lightboxCloseRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(focusTimer);
    }
  }, [selectedIndex]);

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex !== null) {
        if (e.key === "Escape") {
          e.preventDefault();
          setSelectedIndex(null);
          return;
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          showPrev();
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          showNext();
          return;
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, showPrev, showNext, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || photos.length < 2) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touchStartRef.current.x - touch.clientX;
    const dy = touchStartRef.current.y - touch.clientY;
    touchStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  };

  const transitionDuration = reducedMotion ? 0 : 0.2;

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && hasPhotos && (
        <motion.div
          key="event-gallery-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-gallery-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: transitionDuration }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5 md:p-8 bg-brand-ink/85 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Gallery Thumbnail Modal Card */}
          <motion.div
            key="event-gallery-panel"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: transitionDuration, ease: "easeOut" }}
            className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-brand-soft-neutral flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-brand-soft-neutral bg-brand-warm-white">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  {category && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20">
                      {category.split("•")[0]?.trim()}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-brand-indigo border border-brand-soft-neutral tabular-nums">
                    <Images className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {photos.length} {photos.length === 1 ? "Photo" : "Photos"}
                    </span>
                  </span>
                </div>
                <h3
                  id="event-gallery-title"
                  className="text-base sm:text-xl font-extrabold text-brand-ink tracking-tight leading-snug"
                >
                  <BrandText>{title}</BrandText>
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-brand-ink/80 hover:text-white hover:bg-brand-indigo border border-brand-soft-neutral transition-colors focus:outline-none focus:ring-2 focus:ring-brand-indigo focus:ring-offset-2 shadow-2xs"
                aria-label="Close event photo gallery"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Responsive Thumbnail Grid */}
            <div className="p-4 sm:p-6 md:p-7 overflow-y-auto bg-[#FCFBF7]">
              <div
                className={`grid gap-3.5 sm:gap-4 ${
                  photos.length <= 2
                    ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto"
                    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                }`}
              >
                {photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-warm-white border border-brand-soft-neutral hover:border-brand-indigo focus:outline-none focus:ring-2 focus:ring-brand-indigo focus:ring-offset-2 shadow-2xs hover:shadow-md transition-all duration-200 text-left"
                    aria-label={`View photo ${idx + 1} of ${photos.length}: ${photo.alt}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      sizes={
                        photos.length <= 2
                          ? "(max-width: 640px) 92vw, 360px"
                          : "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
                      }
                      className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-105"
                    />

                    {/* Subtle Photo Index Badge */}
                    <span
                      className="absolute top-2.5 left-2.5 inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-brand-ink/75 text-white text-[11px] font-bold tabular-nums backdrop-blur-xs"
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </span>

                    {/* Hover Lightbox Cue */}
                    <div
                      className="absolute inset-0 bg-brand-ink/20 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-brand-indigo text-xs font-bold shadow-md">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>View</span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-7 py-3 border-t border-brand-soft-neutral bg-brand-warm-white flex items-center justify-between text-xs text-brand-ink/70">
              <span className="hidden sm:inline">
                Click any photograph to open fullscreen · Press{" "}
                <kbd className="px-1.5 py-0.5 bg-white border border-brand-soft-neutral rounded text-[10px] font-mono">
                  Esc
                </kbd>{" "}
                to close
              </span>
              <span className="sm:hidden">Tap any photo to open fullscreen</span>
              <button
                type="button"
                onClick={onClose}
                className="text-brand-indigo font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-brand-indigo rounded px-1.5 py-0.5"
              >
                Close gallery
              </button>
            </div>
          </motion.div>

          {/* Fullscreen Lightbox Viewer */}
          <AnimatePresence>
            {activePhoto && selectedIndex !== null && (
              <motion.div
                key="event-lightbox-overlay"
                role="dialog"
                aria-modal="true"
                aria-label={`${title} — photo ${selectedIndex + 1} of ${photos.length}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: transitionDuration }}
                className="fixed inset-0 z-[90] flex flex-col bg-brand-ink/95 backdrop-blur-md text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(null);
                }}
              >
                {/* Lightbox Top Bar */}
                <div
                  className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-black/30"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-brand-indigo text-white text-xs font-extrabold tabular-nums border border-white/15"
                      aria-live="polite"
                    >
                      {selectedIndex + 1} / {photos.length}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white/90 truncate">
                      <BrandText>{title}</BrandText>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                      aria-label="Back to photo grid"
                    >
                      <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">All Photos</span>
                    </button>

                    <button
                      ref={lightboxCloseRef}
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/15 hover:bg-brand-indigo text-white border border-white/25 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                      aria-label="Close gallery"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Lightbox Center Stage with Touch Swipe & Original Aspect Ratio */}
                <div
                  className="relative flex-1 flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-hidden select-none"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Previous Arrow (Tablet/Desktop) */}
                  {photos.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        showPrev();
                      }}
                      className="hidden sm:inline-flex absolute left-4 md:left-6 z-10 items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-brand-indigo text-white border border-white/20 backdrop-blur-sm transition-colors focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                    </button>
                  )}

                  {/* Active Image Preserving Intrinsic Aspect Ratio */}
                  <motion.div
                    key={activePhoto.src}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: reducedMotion ? 0 : 0.18 }}
                    className="relative flex items-center justify-center max-w-full max-h-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      priority
                      sizes="(max-width: 768px) 94vw, 1100px"
                      className="max-h-[72vh] sm:max-h-[78vh] max-w-[92vw] sm:max-w-[82vw] w-auto h-auto object-contain rounded-xl shadow-2xl border border-white/10"
                    />
                  </motion.div>

                  {/* Next Arrow (Tablet/Desktop) */}
                  {photos.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        showNext();
                      }}
                      className="hidden sm:inline-flex absolute right-4 md:right-6 z-10 items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-brand-indigo text-white border border-white/20 backdrop-blur-sm transition-colors focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-6 h-6" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Bottom Controls Bar */}
                <div
                  className="px-4 sm:px-6 py-3 border-t border-white/10 bg-black/30 flex items-center justify-between gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Mobile Previous/Next Controls */}
                  {photos.length > 1 ? (
                    <div className="flex sm:hidden items-center justify-between w-full gap-3">
                      <button
                        type="button"
                        onClick={showPrev}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Previous</span>
                      </button>

                      <span className="text-xs font-semibold text-white/75 tabular-nums">
                        {selectedIndex + 1} / {photos.length}
                      </span>

                      <button
                        type="button"
                        onClick={showNext}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15"
                        aria-label="Next photo"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="sm:hidden" />
                  )}

                  {/* Desktop Helper Caption */}
                  <p className="hidden sm:block text-xs text-white/75 truncate">
                    {activePhoto.alt}
                  </p>
                  <span className="hidden sm:inline shrink-0 text-[11px] text-white/60">
                    Use ← / → arrows to browse · Esc for grid
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
