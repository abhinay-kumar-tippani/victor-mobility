"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface HeroSlide {
  id: string;
  label: string;
  imageSrc: string;
  alt: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
}

const AUTOPLAY_MS = 5000;
const TRANSITION_MS = 600;
const SWIPE_THRESHOLD_PX = 40;

export default function HeroSlider({ slides }: HeroSliderProps) {
  const total = slides.length;
  // Clone tail at slot 0 and head at slot total + 1 for a seamless infinite loop.
  const trackSlides = total > 1 ? [slides[total - 1], ...slides, slides[0]] : slides;

  const [trackIndex, setTrackIndex] = useState(total > 1 ? 1 : 0);
  const [animateTransition, setAnimateTransition] = useState(true);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isTransitioningRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number | null>(null);

  const logicalIndex =
    total <= 1
      ? 0
      : trackIndex === 0
        ? total - 1
        : trackIndex === total + 1
          ? 0
          : trackIndex - 1;

  // Respect OS reduced-motion preference (no autoplay, no slide animation).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause autoplay whenever the browser tab is backgrounded.
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const snapSilentlyTo = useCallback((targetTrackIndex: number) => {
    setAnimateTransition(false);
    setTrackIndex(targetTrackIndex);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setAnimateTransition(true);
        isTransitioningRef.current = false;
      });
    });
  }, []);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    if (reducedMotion) {
      setAnimateTransition(false);
      setTrackIndex((prev) => {
        const cur = prev === 0 ? total : prev === total + 1 ? 1 : prev;
        return cur >= total ? 1 : cur + 1;
      });
      return;
    }
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setAnimateTransition(true);
    setTrackIndex((prev) => (prev >= total + 1 ? total + 1 : prev + 1));
  }, [reducedMotion, total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    if (reducedMotion) {
      setAnimateTransition(false);
      setTrackIndex((prev) => {
        const cur = prev === 0 ? total : prev === total + 1 ? 1 : prev;
        return cur <= 1 ? total : cur - 1;
      });
      return;
    }
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setAnimateTransition(true);
    setTrackIndex((prev) => (prev <= 0 ? 0 : prev - 1));
  }, [reducedMotion, total]);

  const goToSlide = useCallback(
    (index: number) => {
      if (total <= 1) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      if (clamped === logicalIndex) return;
      if (reducedMotion) {
        setAnimateTransition(false);
        setTrackIndex(clamped + 1);
        return;
      }
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      setAnimateTransition(true);
      setTrackIndex(clamped + 1);
    },
    [logicalIndex, reducedMotion, total]
  );

  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (total <= 1) {
      isTransitioningRef.current = false;
      return;
    }
    if (trackIndex === total + 1) {
      snapSilentlyTo(1);
    } else if (trackIndex === 0) {
      snapSilentlyTo(total);
    } else {
      isTransitioningRef.current = false;
    }
  };

  const isPaused = isUserPaused || isHovered || isFocused || isTabHidden || reducedMotion;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const handleFocusCapture = () => setIsFocused(true);

  const handleBlurCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const currentSlide = slides[logicalIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Victor Mobility services"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[200px] w-full overflow-hidden rounded-[20px] bg-[#ECEEF7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31326F] sm:h-[240px] sm:rounded-[24px] min-[1100px]:h-[280px] min-[1100px]:rounded-[28px]"
    >
      {/* Horizontal Slide Track */}
      <div
        onTransitionEnd={handleTrackTransitionEnd}
        className="flex h-full w-full will-change-transform"
        style={{
          transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
          transition:
            animateTransition && !reducedMotion
              ? `transform ${TRANSITION_MS}ms ease-in-out`
              : "none",
        }}
      >
        {trackSlides.map((slide, idx) => {
          const isClone = total > 1 && (idx === 0 || idx === total + 1);
          const realIndex = isClone ? -1 : total > 1 ? idx - 1 : idx;
          const isActiveSlide = !isClone && realIndex === logicalIndex;
          const isPrioritySlide = !isClone && realIndex === 0;
          const shouldLoadEager = !isPrioritySlide && (realIndex === 1 || isClone);

          return (
            <div
              key={`${slide.id}-${idx}`}
              role={isClone ? undefined : "group"}
              aria-roledescription={isClone ? undefined : "slide"}
              aria-label={isClone ? undefined : `${realIndex + 1} of ${total}: ${slide.label}`}
              aria-hidden={isClone || !isActiveSlide ? "true" : undefined}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={slide.imageSrc}
                alt={isClone ? "" : slide.alt}
                fill
                priority={isPrioritySlide}
                loading={shouldLoadEager ? "eager" : undefined}
                sizes="(min-width: 1100px) 1152px, 100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      {/* Bottom-left current service chip */}
      <div
        aria-live="polite"
        className="pointer-events-none absolute bottom-[12px] left-[12px] z-10 rounded-[10px] bg-white px-[12px] py-[6px] text-[12px] font-bold leading-[1.2] text-[#15162F] sm:bottom-[16px] sm:left-[16px] sm:text-[14px]"
      >
        {currentSlide.label}
      </div>

      {/* Left / Right arrows (hidden below 640px, swipe used on mobile) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous service slide"
        className="hidden sm:flex absolute left-[16px] top-1/2 z-10 h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E5F0] bg-white text-[#15162F] transition-colors duration-150 hover:border-[#31326F] hover:bg-[#31326F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31326F]"
      >
        <ChevronLeft className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next service slide"
        className="hidden sm:flex absolute right-[16px] top-1/2 z-10 h-[40px] w-[40px] -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E5F0] bg-white text-[#15162F] transition-colors duration-150 hover:border-[#31326F] hover:bg-[#31326F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31326F]"
      >
        <ChevronRight className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
      </button>

      {/* Bottom-right dots + play/pause control pill */}
      <div className="absolute bottom-[12px] right-[12px] z-10 flex items-center gap-1 rounded-full border border-[#E2E5F0] bg-white py-[2px] pl-[10px] pr-[4px] sm:bottom-[16px] sm:right-[16px]">
        <div className="flex items-center gap-[2px]" role="group" aria-label="Choose a service slide">
          {slides.map((slide, index) => {
            const isActive = index === logicalIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-current={isActive ? "true" : undefined}
                aria-label={`Go to slide ${index + 1} of ${total}: ${slide.label}`}
                onClick={() => goToSlide(index)}
                className="flex h-[32px] items-center justify-center px-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#31326F]"
              >
                <span
                  className={`block h-[8px] rounded-full transition-all duration-200 ${
                    isActive ? "w-[20px] bg-[#31326F]" : "w-[8px] bg-[#C8CCE0]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsUserPaused((prev) => !prev)}
          aria-label={isUserPaused ? "Play service slideshow" : "Pause service slideshow"}
          aria-pressed={isUserPaused}
          className="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[#15162F] transition-colors duration-150 hover:bg-[#ECEEF7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#31326F]"
        >
          {isUserPaused ? (
            <Play className="h-[14px] w-[14px] fill-current" aria-hidden="true" />
          ) : (
            <Pause className="h-[14px] w-[14px] fill-current" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
