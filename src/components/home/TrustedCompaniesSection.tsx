"use client";

import BrandText from "@/components/brand/BrandText";
import Image from "next/image";
import { useId } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

import indiaData from "@/content/india.json";

interface CompanyItem {
  name: string;
  logo: string;
  description?: string;
  darkBg?: boolean;
}

function buildMarqueeRow(items: CompanyItem[], offset: number): CompanyItem[] {
  if (items.length === 0) return [];
  const safeOffset = offset % items.length;
  const rotated = [...items.slice(safeOffset), ...items.slice(0, safeOffset)];
  // Ensure each half of the -50% marquee track fills ultrawide viewports smoothly
  const repeatsPerHalf = items.length < 12 ? Math.ceil(16 / items.length) : 1;
  const half: CompanyItem[] = [];
  for (let i = 0; i < repeatsPerHalf; i++) {
    half.push(...rotated);
  }
  return [...half, ...half];
}

function LogoTile({ company }: { company: CompanyItem }) {
  const needsDarkFrame = company.darkBg || company.name === "Entain India Pvt. Ltd.";
  return (
    <div
      className="w-[180px] sm:w-[210px] h-[160px] rounded-2xl bg-white hover:bg-slate-50 border border-white/10 hover:border-white/25 shadow-sm transition-colors duration-200 flex flex-col items-center justify-center gap-2 p-4 flex-shrink-0 text-center"
    >
      <Image
        src={company.logo}
        alt={`${company.name} logo`}
        width={160}
        height={60}
        loading="lazy"
        unoptimized={company.logo.endsWith(".svg")}
        className={`h-[60px] w-full object-contain ${
          needsDarkFrame
            ? company.name === "Entain India Pvt. Ltd."
              ? "rounded-md bg-[#0E2744] p-2"
              : "rounded-md bg-black p-1.5"
            : ""
        }`}
      />
      <span className="text-slate-700 font-semibold text-xs leading-snug">
        {company.name}
      </span>
      {company.description && (
        <span className="text-slate-600 text-[10px] leading-snug"><BrandText>{company.description}</BrandText></span>
      )}
    </div>
  );
}

interface TrustedCompaniesSectionProps {
  companies?: CompanyItem[];
  description?: string;
}

export default function TrustedCompaniesSection({
  companies,
  description,
}: TrustedCompaniesSectionProps = {}) {
  const headingId = useId();
  const pathname = usePathname();
  const isUae = pathname?.startsWith("/uae");
  const { dict } = useLanguage();

  const sourceCompanies: CompanyItem[] =
    companies && companies.length > 0 ? companies : indiaData.clientCompanies;
  const row1 = buildMarqueeRow(sourceCompanies, 0);
  const row2 = buildMarqueeRow(sourceCompanies, Math.min(4, Math.floor(sourceCompanies.length / 2) || 0));
  const row3 = buildMarqueeRow(sourceCompanies, Math.min(8, Math.floor((sourceCompanies.length * 3) / 4) || 0));

  const effectiveDescription =
    description ||
    (isUae
      ? (dict.companies.uaeDescription || dict.companies.description)
      : dict.companies.description);

  return (
    <section
      id="clients"
      aria-labelledby={headingId}
      className="py-14 sm:py-20 bg-[#07182C] text-white border-b border-white/10 relative overflow-hidden"
    >
      {/* Component-scoped marquee keyframes */}
      <style>{`
        @keyframes marquee-rtl {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-ltr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .slider-rtl {
          animation: marquee-rtl 38s linear infinite;
        }
        .slider-ltr {
          animation: marquee-ltr 34s linear infinite;
        }
        .slider-ltr-slow {
          animation: marquee-ltr 40s linear infinite;
        }
        .slider-rtl:hover,
        .slider-ltr:hover,
        .slider-ltr-slow:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .slider-rtl,
          .slider-ltr,
          .slider-ltr-slow {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Header Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10 sm:mb-14">
        <span className="uppercase text-indigo-400 block mb-2 section-eyebrow">
          <BrandText>{dict.companies.eyebrow}</BrandText>
        </span>
        <h2
          id={headingId}
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3"
        >
          <BrandText>{dict.companies.title}</BrandText>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          <BrandText>{effectiveDescription}</BrandText>
        </p>
      </div>

      {/* 3 Continuous Sliders with Ambient Edge Gradients matching Image 2 */}
      <div className="relative w-full overflow-hidden space-y-3.5 sm:space-y-4">
        {/* Left & Right Edge Fades for Seamless Infinite Effect */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-[#07182C] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-[#07182C] to-transparent z-10" />

        {/* Row 1: Left to Right */}
        <div className="flex overflow-hidden">
          <div className="flex gap-3.5 sm:gap-4 slider-ltr w-max will-change-transform py-1">
            {row1.map((company, index) => (
              <LogoTile key={`r1-${company.name}-${index}`} company={company} />
            ))}
          </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex overflow-hidden">
          <div className="flex gap-3.5 sm:gap-4 slider-rtl w-max will-change-transform py-1">
            {row2.map((company, index) => (
              <LogoTile key={`r2-${company.name}-${index}`} company={company} />
            ))}
          </div>
        </div>

        {/* Row 3: Left to Right */}
        <div className="flex overflow-hidden">
          <div className="flex gap-3.5 sm:gap-4 slider-ltr-slow w-max will-change-transform py-1">
            {row3.map((company, index) => (
              <LogoTile key={`r3-${company.name}-${index}`} company={company} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 px-4 pt-5 sm:mt-12 sm:px-6 lg:px-8">
        <p className="ml-auto max-w-4xl text-right text-xs leading-5 text-slate-400">
          All the logos are properties of their subjective companies, we do not own and we do not condone the misuse of the logo(s) provided above
        </p>
      </div>
    </section>
  );
}
