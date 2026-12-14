import DriverWorkplaceSection from "@/components/training/DriverWorkplaceSection";
import DriverWelfareSection from "@/components/training/DriverWelfareSection";
import DriverStoriesSection from "@/components/training/DriverStoriesSection";
import DriverBenefitsSection from "@/components/training/DriverBenefitsSection";
import DriveWithVictorSection from "@/components/training/DriveWithVictorSection";
import {
  DRIVER_ENGAGEMENT_FLAGS,
  DRIVER_WORKPLACE_SECTION,
  DRIVER_WELFARE_SECTION,
  DRIVER_STORIES_SECTION,
  DRIVER_STORIES,
  DRIVER_BENEFITS_SECTION,
  DRIVE_WITH_VICTOR_SECTION,
} from "@/content/driver-engagement";
import type { ContactData } from "@/types/content";

interface DriverEngagementSectionsProps {
  contact: ContactData;
}

export default function DriverEngagementSections({
  contact,
}: DriverEngagementSectionsProps) {
  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Section 1 — A Secure & Supportive Workplace */}
      <DriverWorkplaceSection
        id={DRIVER_WORKPLACE_SECTION.id}
        eyebrow={DRIVER_WORKPLACE_SECTION.eyebrow}
        heading={DRIVER_WORKPLACE_SECTION.heading}
        description={DRIVER_WORKPLACE_SECTION.description}
        features={DRIVER_WORKPLACE_SECTION.features}
      />

      {/* Section 2 — At Victor, Every Driver Matters */}
      <DriverWelfareSection
        id={DRIVER_WELFARE_SECTION.id}
        eyebrow={DRIVER_WELFARE_SECTION.eyebrow}
        heading={DRIVER_WELFARE_SECTION.heading}
        description={DRIVER_WELFARE_SECTION.description}
        photo={DRIVER_WELFARE_SECTION.photo}
        features={DRIVER_WELFARE_SECTION.features}
      />

      {/* Section 3 — Driver Stories (Illustrative placeholders in dev preview only) */}
      {DRIVER_ENGAGEMENT_FLAGS.showIllustrativeDriverStories && (
        <DriverStoriesSection
          id={DRIVER_STORIES_SECTION.id}
          eyebrow={DRIVER_STORIES_SECTION.eyebrow}
          heading={DRIVER_STORIES_SECTION.heading}
          description={DRIVER_STORIES_SECTION.description}
          drivers={DRIVER_STORIES}
        />
      )}

      {/* Section 4 — Financial Assistance & Driver Benefits (Proposed, dev preview only) */}
      {DRIVER_ENGAGEMENT_FLAGS.showProposedDriverBenefits && (
        <DriverBenefitsSection
          id={DRIVER_BENEFITS_SECTION.id}
          eyebrow={DRIVER_BENEFITS_SECTION.eyebrow}
          heading={DRIVER_BENEFITS_SECTION.heading}
          description={DRIVER_BENEFITS_SECTION.description}
          pendingNotice={DRIVER_BENEFITS_SECTION.pendingNotice}
          benefits={DRIVER_BENEFITS_SECTION.benefits}
        />
      )}

      {/* Section 5 — Drive with Victor */}
      <DriveWithVictorSection
        id={DRIVE_WITH_VICTOR_SECTION.id}
        eyebrow={DRIVE_WITH_VICTOR_SECTION.eyebrow}
        heading={DRIVE_WITH_VICTOR_SECTION.heading}
        description={DRIVE_WITH_VICTOR_SECTION.description}
        panels={DRIVE_WITH_VICTOR_SECTION.panels}
        whatsappBaseUrl={contact.whatsappBaseUrl}
      />
    </div>
  );
}
