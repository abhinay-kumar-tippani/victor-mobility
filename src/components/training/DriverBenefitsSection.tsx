import BrandText from "@/components/brand/BrandText";
import { Fuel, Wallet, Wrench, Clock } from "lucide-react";
import type { EngagementFeatureItem } from "@/content/driver-engagement";

interface DriverBenefitsSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  pendingNotice: string;
  benefits: EngagementFeatureItem[];
}

const BENEFIT_ICONS = [Fuel, Wallet, Wrench];

export default function DriverBenefitsSection({
  id,
  eyebrow,
  heading,
  description,
  pendingNotice,
  benefits,
}: DriverBenefitsSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="rounded-2xl bg-brand-warm-white/70 border border-brand-soft-neutral p-6 sm:p-10 lg:p-12 space-y-8 scroll-mt-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="max-w-2xl space-y-3">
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

        <div
          role="note"
          className="max-w-md rounded-xl border border-amber-500/30 bg-amber-50/75 px-4 py-3 text-xs text-amber-950 leading-relaxed flex items-start gap-2.5"
        >
          <Clock
            className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{pendingNotice}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {benefits.map((benefit, idx) => {
          const Icon = BENEFIT_ICONS[idx] || Fuel;
          return (
            <div
              key={benefit.id}
              className="rounded-xl bg-white border border-brand-soft-neutral p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-warm-white border border-brand-soft-neutral text-brand-indigo">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-ink/50">
                    Proposed
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-brand-ink">
                  <BrandText>{benefit.title}</BrandText>
                </h3>
                <p className="text-xs sm:text-sm text-brand-ink/75 leading-relaxed">
                  <BrandText>{benefit.description}</BrandText>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
