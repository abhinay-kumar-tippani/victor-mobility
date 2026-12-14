import Image from "next/image";
import BrandText from "@/components/brand/BrandText";
import {
  Headphones,
  BookOpenCheck,
  HeartPulse,
  MessageSquareText,
} from "lucide-react";
import type { EngagementFeatureItem } from "@/content/driver-engagement";

interface DriverWelfareSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  photo: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  features: EngagementFeatureItem[];
}

const WELFARE_ICONS = [
  Headphones,
  BookOpenCheck,
  HeartPulse,
  MessageSquareText,
];

export default function DriverWelfareSection({
  id,
  eyebrow,
  heading,
  description,
  photo,
  features,
}: DriverWelfareSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="rounded-2xl bg-brand-warm-white border border-brand-soft-neutral p-6 sm:p-10 lg:p-12 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Asymmetric Photographic Column */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-brand-soft-neutral bg-white">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 440px"
            />
          </div>
          <p className="text-xs text-brand-ink/60 leading-relaxed">
            <BrandText>{photo.caption}</BrandText>
          </p>
        </div>

        {/* Narrative & 4 Welfare Pillars */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-2 border-t border-brand-soft-neutral">
            {features.map((feature, idx) => {
              const Icon = WELFARE_ICONS[idx] || Headphones;
              return (
                <div key={feature.id} className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-brand-soft-neutral text-brand-indigo">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-brand-ink leading-snug">
                      <BrandText>{feature.title}</BrandText>
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-ink/75 leading-relaxed">
                      <BrandText>{feature.description}</BrandText>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
