"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Search, X } from "lucide-react";

export interface DirectoryTeamMember {
  id: string;
  slug: string;
  fullName: string;
  designation: string;
  location?: string;
  photoUrl: string;
}

interface TeamDirectoryGridProps {
  members: DirectoryTeamMember[];
}

export default function TeamDirectoryGrid({ members }: TeamDirectoryGridProps) {
  const [query, setQuery] = useState("");

  const filteredMembers = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return members;
    return members.filter(
      (member) =>
        member.fullName.toLowerCase().includes(trimmed) ||
        member.designation.toLowerCase().includes(trimmed)
    );
  }, [members, query]);

  return (
    <section aria-labelledby="team-members-heading" className="space-y-6">
      {/* Section Header + Minimal Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="team-members-heading"
            className="text-[24px] font-extrabold tracking-[-0.02em] text-[#15162F] sm:text-[28px]"
          >
            Our Team Members
          </h2>
          <p className="mt-1 text-[14px] text-[#5B5E73] sm:text-[15px]">
            Select any team member to view their direct contact card and QR code.
          </p>
        </div>

        <div className="relative w-full sm:w-[280px] md:w-[320px]">
          <label htmlFor="team-member-search" className="sr-only">
            Search team members by name or designation
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5E73]"
            aria-hidden="true"
          />
          <input
            id="team-member-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or role..."
            className="h-[44px] w-full rounded-[12px] border border-[#E2E5F0] bg-white pl-10 pr-9 text-[14px] text-[#15162F] placeholder:text-[#5B5E73]/75 transition-colors focus:border-[#31326F] focus:outline-none focus:ring-2 focus:ring-[#31326F]/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#5B5E73] hover:bg-[#ECEEF7] hover:text-[#15162F]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Responsive Cards Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member) => (
            <Link
              key={member.id}
              href={`/team/${member.slug}`}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E2E5F0] bg-white transition-all duration-150 hover:-translate-y-[2px] hover:border-[#31326F]/30 hover:shadow-[0_10px_24px_rgba(21,22,47,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31326F]"
            >
              {/* Employee Portrait */}
              <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#ECEEF7]">
                <Image
                  src={member.photoUrl}
                  alt={member.fullName}
                  fill
                  sizes="(min-width: 1024px) 368px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between gap-5 p-[22px]">
                <div className="space-y-1.5">
                  <h3 className="text-[18px] font-bold leading-[1.3] text-[#15162F]">
                    {member.fullName}
                  </h3>
                  <p className="text-[14px] font-semibold leading-[1.4] text-[#31326F]">
                    {member.designation}
                  </p>
                  {member.location && (
                    <p className="flex items-center gap-1.5 pt-1 text-[13px] text-[#5B5E73]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#5B5E73]" aria-hidden="true" />
                      <span>{member.location}</span>
                    </p>
                  )}
                </div>

                <span className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-[#E2E5F0] bg-[#F7F8FC] px-4 text-[13.5px] font-bold text-[#15162F] transition-colors duration-150 group-hover:border-[#31326F] group-hover:bg-[#31326F] group-hover:text-white">
                  <span>View Digital Business Card</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] border border-[#E2E5F0] bg-white px-6 py-12 text-center">
          <p className="text-[15px] font-semibold text-[#15162F]">
            No team members match &ldquo;{query.trim()}&rdquo;.
          </p>
          <p className="mt-1 text-[13.5px] text-[#5B5E73]">
            Try searching by another name or role, or clear the search filter.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex h-[40px] items-center rounded-[10px] bg-[#31326F] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#252659]"
          >
            Show All Team Members
          </button>
        </div>
      )}
    </section>
  );
}
