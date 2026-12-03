import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, MapPin } from "lucide-react";

import BrandLogo from "@/components/brand/BrandLogo";
import TeamDirectoryGrid, { type DirectoryTeamMember } from "@/components/team/TeamDirectoryGrid";
import { getPublishedEmployees } from "@/lib/team/team-data";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL("https://victormobility.in"),
  title: "Meet Our Team | Victor Mobility",
  description:
    "Connect with the leadership and corporate mobility team behind Victor Mobility Pvt. Ltd. Access verified digital business cards and direct contacts.",
  alternates: { canonical: "https://victormobility.in/team" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#15162F",
  width: "device-width",
  initialScale: 1,
};

export default function PublicTeamDirectoryPage() {
  const publishedEmployees = getPublishedEmployees();
  const founder = publishedEmployees.find((emp) => emp.slug === "jahangir");

  const regularMembers: DirectoryTeamMember[] = publishedEmployees
    .filter((emp) => emp.slug !== "jahangir")
    .map((emp) => ({
      id: emp.id,
      slug: emp.slug,
      fullName: emp.fullName,
      designation: emp.designation,
      location: emp.location,
      photoUrl: emp.photoUrl,
    }));

  return (
    <div
      className={`${plusJakartaSans.className} min-h-screen w-full bg-[#F7F8FC] px-[20px] pt-[16px] pb-[40px] text-[#15162F] antialiased sm:px-[40px] sm:pt-[22px] sm:pb-[52px] min-[1100px]:px-[64px] min-[1100px]:pt-[28px] min-[1100px]:pb-[64px]`}
      style={{
        fontFamily: `${plusJakartaSans.style.fontFamily}, system-ui, sans-serif`,
      }}
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-[28px] sm:gap-[36px]">
        {/* Section 1: Header & Page Introduction */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/india"
              aria-label="Victor Mobility — Visit corporate website"
              className="inline-flex items-center rounded-lg transition-opacity duration-150 hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31326F]"
            >
              <BrandLogo className="h-[54px] sm:h-[70px] min-[1100px]:h-[84px] aspect-[810/430] mix-blend-multiply" />
            </Link>

            <Link
              href="/sociallinks"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2E5F0] bg-white px-4 py-2 text-[13px] font-bold text-[#31326F] shadow-[0_1px_2px_rgba(21,22,47,0.05)] transition-colors duration-150 hover:border-[#31326F] hover:bg-[#31326F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31326F]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Back to Social Links</span>
            </Link>
          </div>

          <div className="border-b border-[#E2E5F0] pb-6">
            <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#15162F] sm:text-[42px] min-[1100px]:text-[48px]">
              Meet Our Team
            </h1>
            <p className="mt-2.5 max-w-[600px] text-[16px] font-normal leading-[1.55] text-[#5B5E73] sm:text-[18px]">
              Connect with the people behind Victor Mobility.
            </p>
          </div>
        </header>

        <main id="main-content" className="flex flex-col gap-[36px] sm:gap-[44px]">
          {/* Section 2: Featured Founder & Chairman */}
          {founder && (
            <section aria-labelledby="featured-leadership-heading">
              <Link
                href={`/team/${founder.slug}`}
                className="group relative grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#2F3170] bg-[#1C1E4A] text-white shadow-[0_12px_32px_rgba(21,22,47,0.12)] transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[0_18px_40px_rgba(21,22,47,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31326F] md:grid-cols-12"
              >
                {/* Prominent Founder Portrait */}
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#15162F] md:col-span-5 md:aspect-auto md:min-h-[340px] lg:col-span-4">
                  <Image
                    src={founder.photoUrl}
                    alt={`${founder.fullName}, ${founder.designation}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 384px, (min-width: 768px) 42vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Leadership Copy & CTA */}
                <div className="flex flex-col justify-between gap-6 p-[24px] sm:p-[32px] md:col-span-7 lg:col-span-8 lg:p-[40px]">
                  <div className="space-y-4">
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6E8F7]">
                      Our Leadership
                    </span>

                    <div className="space-y-1.5">
                      <h2
                        id="featured-leadership-heading"
                        className="text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[38px]"
                      >
                        {founder.fullName}
                      </h2>
                      <p className="text-[16px] font-semibold text-[#D3D6EE] sm:text-[18px]">
                        {founder.designation}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5 text-[13.5px] font-medium text-[#E2E5F5]">
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="h-4 w-4 shrink-0 text-[#B8BCE6]" aria-hidden="true" />
                        <span>18+ Years of Industry Experience</span>
                      </span>
                      {founder.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 shrink-0 text-[#B8BCE6]" aria-hidden="true" />
                          <span>{founder.location}</span>
                        </span>
                      )}
                    </div>

                    {founder.bio && (
                      <p className="max-w-[640px] text-[15px] font-normal leading-[1.6] text-[#D8DBF0] sm:text-[16px]">
                        {founder.bio}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <span className="inline-flex h-[46px] w-fit items-center gap-2.5 rounded-[12px] bg-white px-[22px] text-[14px] font-bold text-[#15162F] shadow-xs transition-colors duration-150 group-hover:bg-[#ECEEF7]">
                      <span>View Digital Business Card</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </section>
          )}

          {/* Section 3: Our Team Members */}
          <TeamDirectoryGrid members={regularMembers} />
        </main>

        <footer className="border-t border-[#E2E5F0] pt-6 text-center text-[13px] font-normal text-[#5B5E73] sm:text-[14px]">
          © 2026 Victor Mobility Pvt. Ltd. · On Time Every Time.
        </footer>
      </div>
    </div>
  );
}
