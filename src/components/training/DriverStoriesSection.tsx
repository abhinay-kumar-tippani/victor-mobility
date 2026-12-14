"use client";

import { useState } from "react";
import Image from "next/image";
import BrandText from "@/components/brand/BrandText";
import { MapPin, ArrowLeftRight } from "lucide-react";
import type { DriverStoryItem } from "@/content/driver-engagement";

interface DriverStoriesSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  drivers: DriverStoryItem[];
}

export default function DriverStoriesSection({
  id,
  eyebrow,
  heading,
  description,
  drivers,
}: DriverStoriesSectionProps) {
  const defaultFeatured = drivers.find((d) => d.featured) || drivers[0];
  const [selectedDriverId, setSelectedDriverId] = useState<string>(
    defaultFeatured?.id ?? ""
  );

  if (!drivers.length) return null;

  const featuredDriver =
    drivers.find((d) => d.id === selectedDriverId) || defaultFeatured;
  const secondaryDrivers = drivers.filter((d) => d.id !== featuredDriver.id);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="space-y-8 scroll-mt-24 pt-6 border-t border-brand-soft-neutral/80"
    >
      <div className="max-w-3xl space-y-3">
        <span className="uppercase text-brand-indigo font-bold block section-eyebrow section-eyebrow--compact">
          {eyebrow}
        </span>
        <h2
          id={`${id}-heading`}
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight"
        >
          <BrandText>{heading}</BrandText>
        </h2>
        <p className="text-sm sm:text-base text-brand-ink/80 leading-relaxed">
          <BrandText>{description}</BrandText>
        </p>
      </div>

      {/* Editorial Grid: Featured Driver Left, 3 Interactive Stacked Stories Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Featured Driver Story (Left 6 Cols) */}
        <article
          key={featuredDriver.id}
          aria-live="polite"
          className="lg:col-span-6 rounded-2xl bg-white border border-brand-soft-neutral overflow-hidden flex flex-col justify-between"
        >
          <div className="relative aspect-[4/3] w-full bg-brand-warm-white overflow-hidden">
            <Image
              src={featuredDriver.imageSrc}
              alt={featuredDriver.imageAlt}
              fill
              className="object-cover object-[50%_28%]"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
            {featuredDriver.isPlaceholder && (
              <span className="absolute top-3 left-3 rounded-md bg-brand-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                Illustrative Placeholder Profile
              </span>
            )}
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
            <blockquote className="text-lg sm:text-xl font-semibold text-brand-ink leading-relaxed">
              &ldquo;{featuredDriver.testimonial}&rdquo;
            </blockquote>

            <div className="pt-4 border-t border-brand-soft-neutral flex items-center justify-between gap-4">
              <div>
                <p className="text-base font-extrabold text-brand-ink">
                  {featuredDriver.name}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-indigo mt-0.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{featuredDriver.location}</span>
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-ink/50">
                Sample Profile
              </span>
            </div>
          </div>
        </article>

        {/* Secondary Driver Stories (Right 6 Cols Stacked, Clickable to Enlarge Left) */}
        <div
          className="lg:col-span-6 rounded-2xl bg-white border border-brand-soft-neutral divide-y divide-brand-soft-neutral flex flex-col justify-between overflow-hidden"
          role="list"
          aria-label="More driver stories — select any driver to view featured profile"
        >
          {secondaryDrivers.map((driver) => (
            <button
              key={driver.id}
              type="button"
              onClick={() => setSelectedDriverId(driver.id)}
              aria-label={`View ${driver.name} (${driver.location}) in featured panel`}
              className="group w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 flex-1 transition-colors duration-200 hover:bg-brand-warm-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-indigo focus-visible:ring-inset cursor-pointer motion-reduce:transition-none"
            >
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl overflow-hidden border border-brand-soft-neutral bg-brand-warm-white">
                <Image
                  src={driver.imageSrc}
                  alt={driver.imageAlt}
                  fill
                  className="object-cover object-top"
                  sizes="112px"
                />
              </div>

              <div className="space-y-2.5 flex-1">
                <blockquote className="text-sm sm:text-base font-medium text-brand-ink/90 leading-relaxed">
                  &ldquo;{driver.testimonial}&rdquo;
                </blockquote>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-bold text-brand-ink">{driver.name}</span>
                    <span className="text-brand-ink/30" aria-hidden="true">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-indigo">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      <span>{driver.location}</span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-indigo/70 group-hover:text-brand-indigo transition-colors">
                    <ArrowLeftRight className="w-3 h-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
