import Image from "next/image";
import BrandText from "@/components/brand/BrandText";
import { ArrowUpRight } from "lucide-react";
import type { RecruitmentPanelContent } from "@/content/driver-engagement";

interface DriveWithVictorSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  panels: RecruitmentPanelContent[];
  whatsappBaseUrl: string;
}

export default function DriveWithVictorSection({
  id,
  eyebrow,
  heading,
  description,
  panels,
  whatsappBaseUrl,
}: DriveWithVictorSectionProps) {
  const isSinglePanel = panels.length === 1;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="rounded-2xl sm:rounded-3xl bg-[#15162F] border border-white/10 p-6 sm:p-10 lg:p-12 text-white space-y-8 sm:space-y-10 scroll-mt-24"
    >
      <div className="max-w-3xl space-y-3">
        <span className="uppercase text-amber-400 font-bold block section-eyebrow section-eyebrow--compact">
          {eyebrow}
        </span>
        <h2
          id={`${id}-heading`}
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight"
        >
          <BrandText>{heading}</BrandText>
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          <BrandText>{description}</BrandText>
        </p>
      </div>

      <div
        className={
          isSinglePanel
            ? "grid grid-cols-1"
            : "grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        }
      >
        {panels.map((panel, index) => {
          const isLightCard = isSinglePanel || index === 0;
          const whatsappHref = `${whatsappBaseUrl}?text=${encodeURIComponent(
            panel.whatsappDraft
          )}`;

          return (
            <article
              key={panel.id}
              className={`rounded-2xl overflow-hidden border ${
                isLightCard
                  ? "bg-white text-brand-ink border-white"
                  : "bg-[#1E2044] text-white border-white/15"
              } ${
                isSinglePanel
                  ? "grid grid-cols-1 lg:grid-cols-12 items-center"
                  : "flex flex-col justify-between"
              }`}
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden bg-brand-warm-white ${
                  isSinglePanel ? "lg:col-span-6 lg:h-full" : ""
                }`}
              >
                <Image
                  src={panel.imageSrc}
                  alt={panel.imageAlt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 540px"
                />
              </div>

              <div
                className={`p-6 sm:p-8 flex flex-col justify-between gap-5 ${
                  isSinglePanel ? "lg:col-span-6 lg:p-10" : "flex-1"
                }`}
              >
                <div className="space-y-3">
                  {panel.statusTag && (
                    <span
                      className={`inline-block rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        isLightCard
                          ? "bg-brand-warm-white text-brand-indigo border border-brand-soft-neutral"
                          : "bg-white/10 text-amber-300 border border-white/15"
                      }`}
                    >
                      {panel.statusTag}
                    </span>
                  )}

                  <h3
                    className={`font-extrabold tracking-tight ${
                      isSinglePanel
                        ? "text-xl sm:text-2xl lg:text-3xl"
                        : "text-xl sm:text-2xl"
                    } ${isLightCard ? "text-brand-ink" : "text-white"}`}
                  >
                    <BrandText>{panel.title}</BrandText>
                  </h3>

                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isLightCard ? "text-brand-ink/75" : "text-white/80"
                    }`}
                  >
                    <BrandText>{panel.description}</BrandText>
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isLightCard
                        ? "bg-brand-indigo text-white hover:bg-brand-blue focus-visible:outline-brand-indigo"
                        : "bg-white text-brand-ink hover:bg-brand-warm-white focus-visible:outline-white"
                    }`}
                  >
                    <span>{panel.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <p
                    className={`text-xs leading-relaxed ${
                      isLightCard ? "text-brand-ink/60" : "text-white/65"
                    }`}
                  >
                    {panel.actionNote}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
