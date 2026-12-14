import BrandText from "@/components/brand/BrandText";
import { Briefcase, FileCheck2, Building2 } from "lucide-react";
import type { EngagementFeatureItem } from "@/content/driver-engagement";

interface DriverWorkplaceSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  features: EngagementFeatureItem[];
}

const FEATURE_ICONS = [Briefcase, FileCheck2, Building2];

export default function DriverWorkplaceSection({
  id,
  eyebrow,
  heading,
  description,
  features,
}: DriverWorkplaceSectionProps) {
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, idx) => {
          const Icon = FEATURE_ICONS[idx] || Briefcase;
          return (
            <div
              key={feature.id}
              className="rounded-xl bg-white border border-brand-soft-neutral p-6 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-brand-indigo/40"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Icon
                    className="w-5 h-5 text-brand-indigo shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold tracking-widest text-brand-ink/35">
                    0{idx + 1}
                  </span>
                </div>
                <div className="h-0.5 w-8 bg-brand-indigo/25" aria-hidden="true" />
                <h3 className="text-base sm:text-lg font-bold text-brand-ink">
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
    </section>
  );
}
