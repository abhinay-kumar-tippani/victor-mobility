"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface HeroSlide {
  id: string;
  label: string;
  imageSrc: string;
  alt: string;
  objectPositionClass?: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
}

const AUTOPLAY_MS = 2000;
const TRANSITION_MS = 600;

export default function HeroSlider({ slides }: HeroSliderProps) {
  const total = slides.length;
  // Clone tail at slot 0 and head at slot total + 1 for a seamless infinite loop.
  const trackSlides = total > 1 ? [slides[total - 1], ...slides, slides[0]] : slides;

  const [trackIndex, setTrackIndex] = useState(total > 1 ? 1 : 0);
  const [animateTransition, setAnimateTransition] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isTransitioningRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const logicalIndex =
    total <= 1
      ? 0
      : trackIndex === 0
        ? total - 1
        : trackIndex === total + 1
          ? 0
          : trackIndex - 1;

  // Respect OS reduced-motion preference.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause autoplay only when the browser tab is hidden to save CPU.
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

  const isPaused = isTabHidden || reducedMotion;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, total]);

  const currentSlide = slides[logicalIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Victor Mobility services"
      className="relative h-[200px] w-full overflow-hidden rounded-[20px] bg-[#ECEEF7] sm:h-[240px] sm:rounded-[24px] min-[1100px]:h-[280px] min-[1100px]:rounded-[28px]"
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
                className={`object-cover ${slide.objectPositionClass ?? "object-center"}`}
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
    </div>
  );
}
