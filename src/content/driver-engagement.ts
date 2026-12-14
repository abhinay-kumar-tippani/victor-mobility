export interface DriverStoryItem {
  id: string;
  name: string;
  location: string;
  testimonial: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  featured?: boolean;
  isPlaceholder: boolean;
}

export interface EngagementFeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface RecruitmentPanelContent {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  actionNote: string;
  whatsappDraft: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  statusTag?: string;
}

const isDevPreview = process.env.NODE_ENV !== "production";

/**
 * Environment-aware feature flags keeping unconfirmed or placeholder-only
 * sections visible in development previews while hidden in production builds
 * until Victor Mobility management confirms and replaces placeholder assets.
 */
export const DRIVER_ENGAGEMENT_FLAGS = {
  showIllustrativeDriverStories:
    isDevPreview || process.env.NEXT_PUBLIC_SHOW_ILLUSTRATIVE_DRIVER_STORIES === "true",
  showProposedDriverBenefits:
    isDevPreview || process.env.NEXT_PUBLIC_SHOW_PROPOSED_DRIVER_BENEFITS === "true",
} as const;

/**
 * Tracks visual assets temporarily rendered as placeholders because external
 * AI image generation quota (`RESOURCE_EXHAUSTED`) reset was required after generating
 * supervisor-chauffeur-briefing.webp, driver-rajesh-kumar.webp, and driver-suresh-reddy.webp.
 */
export const MISSING_GENERATED_ASSETS = [
  {
    path: "/images/driver-training/driver-mohammed-imran.webp",
    subject: "Driver 3 (Mohammed Imran, Mumbai) standing beside a white Hyundai Aura",
  },
  {
    path: "/images/driver-training/driver-prakash-sharma.webp",
    subject: "Driver 4 (Prakash Sharma, Pune) standing near a corporate fleet",
  },
  {
    path: "/images/driver-training/apply-as-driver.webp",
    subject: "Apply as a Driver panel — Uniformed Indian chauffeur standing beside a white corporate sedan",
  },
] as const;

export const DRIVER_WORKPLACE_SECTION = {
  id: "driver-opportunities",
  eyebrow: "DRIVER OPPORTUNITIES",
  heading: "A Secure Place to Build Your Future",
  description:
    "At Victor Mobility, we believe professional drivers deserve a respectful working environment, operational support and opportunities for growth.",
  features: [
    {
      id: "earning-opportunities",
      title: "Earning Opportunities",
      description:
        "Opportunities to work across corporate transportation assignments.",
    },
    {
      id: "payment-transparency",
      title: "Payment Transparency",
      description:
        "Clear communication regarding payment arrangements and processes.",
    },
    {
      id: "corporate-assignments",
      title: "Corporate Assignments",
      description:
        "Work within a professional corporate transportation environment.",
    },
  ] satisfies EngagementFeatureItem[],
};

export const DRIVER_WELFARE_SECTION = {
  id: "driver-welfare",
  eyebrow: "DRIVER WELFARE",
  heading: "Caring for Those Who Keep Us Moving",
  description:
    "Our drivers are at the heart of every journey. We believe in creating a supportive environment where every driver is valued, respected and encouraged to grow professionally.",
  photo: {
    src: "/images/driver-training/supervisor-chauffeur-briefing.webp",
    alt: "Corporate transportation supervisor interacting with uniformed Indian chauffeurs beside white corporate sedans (illustrative imagery)",
    caption:
      "Operational supervisors conduct regular pre-shift discussions alongside uniformed chauffeurs (illustrative imagery).",
    width: 1200,
    height: 900,
  },
  features: [
    {
      id: "operational-support-24-7",
      title: "24/7 Operational Support",
      description:
        "Assistance during operational difficulties, emergencies and vehicle breakdowns.",
    },
    {
      id: "professional-development",
      title: "Professional Development",
      description:
        "Structured briefings and guidance to strengthen driving and passenger service standards.",
    },
    {
      id: "driver-wellbeing",
      title: "Driver Well-being",
      description:
        "Emphasis on driver fitness, readiness and safe working practices.",
    },
    {
      id: "open-communication",
      title: "Open Communication",
      description:
        "Encouraging drivers to communicate operational concerns and feedback with supervisors.",
    },
  ] satisfies EngagementFeatureItem[],
};

export const DRIVER_STORIES_SECTION = {
  id: "driver-stories",
  eyebrow: "DRIVER STORIES",
  heading: "The People Behind the Wheel",
  description:
    "Every journey begins with a dedicated individual. Meet the people whose professionalism and commitment keep transportation moving.",
};

/**
 * Single centralized data array for Driver Stories.
 * Replace portraits, names, locations, and verified testimonials here without modifying UI components.
 */
export const DRIVER_STORIES: DriverStoryItem[] = [
  {
    id: "rajesh-kumar",
    name: "Rajesh Kumar",
    location: "Hyderabad",
    testimonial:
      "A professional working environment and regular safety briefings help me approach every journey with greater confidence.",
    imageSrc: "/images/driver-training/driver-rajesh-kumar.webp",
    imageAlt:
      "Illustrative portrait of a uniformed Indian chauffeur seated inside a white sedan photographed from the driver's window",
    width: 1200,
    height: 900,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "suresh-reddy",
    name: "Suresh Reddy",
    location: "Bengaluru",
    testimonial:
      "I believe punctuality, discipline and passenger safety are the foundations of professional driving.",
    imageSrc: "/images/driver-training/driver-suresh-reddy.webp",
    imageAlt:
      "Illustrative portrait of a smiling Indian chauffeur in a clean white uniform seated inside a corporate vehicle",
    width: 800,
    height: 800,
    featured: false,
    isPlaceholder: true,
  },
  {
    id: "mohammed-imran",
    name: "Mohammed Imran",
    location: "Mumbai",
    testimonial:
      "Regular communication with the operations team helps drivers prepare for their daily assignments.",
    imageSrc: "/images/driver-training/driver-mohammed-imran.webp",
    imageAlt:
      "Illustrative portrait of a professional Indian chauffeur in a white uniform standing beside a white compact sedan",
    width: 800,
    height: 800,
    featured: false,
    isPlaceholder: true,
  },
  {
    id: "prakash-sharma",
    name: "Prakash Sharma",
    location: "Pune",
    testimonial:
      "Every passenger deserves a safe, comfortable and respectful journey.",
    imageSrc: "/images/driver-training/driver-prakash-sharma.webp",
    imageAlt:
      "Illustrative portrait of a senior Indian chauffeur standing beside white corporate sedans",
    width: 800,
    height: 800,
    featured: false,
    isPlaceholder: true,
  },
];

export const DRIVER_BENEFITS_SECTION = {
  id: "driver-benefits",
  eyebrow: "DRIVER SUPPORT",
  heading: "Supporting Drivers Beyond the Road",
  description:
    "Professional drivers face responsibilities both on and off the road. Explore potential support initiatives designed around their needs.",
  pendingNotice:
    "Proposed initiatives pending management confirmation. Details below are exploratory and do not constitute approved policies, pricing, discounts, or guarantees.",
  benefits: [
    {
      id: "fuel-assistance",
      title: "Fuel Assistance",
      description:
        "Proposed operational coordination options for shift fuel readiness, currently under review pending management confirmation.",
    },
    {
      id: "financial-assistance",
      title: "Financial Assistance",
      description:
        "Exploratory driver support frameworks being evaluated for potential introduction, subject to formal management approval.",
    },
    {
      id: "vehicle-maintenance-support",
      title: "Vehicle Maintenance Support",
      description:
        "Proposed structured service and upkeep coordination concepts aimed at supporting vehicle reliability, awaiting confirmation.",
    },
  ] satisfies EngagementFeatureItem[],
};

export const DRIVE_WITH_VICTOR_SECTION = {
  id: "drive-with-victor",
  eyebrow: "JOIN OUR NETWORK",
  heading: "Your Next Journey Starts Here",
  description:
    "If you are a professional driver exploring corporate transportation opportunities, connect with Victor Mobility to learn more.",
  panels: [
    {
      id: "apply-as-driver",
      title: "Apply as a Driver",
      description:
        "Interested in professional corporate driving opportunities? Connect with our team to discuss available opportunities.",
      ctaLabel: "Apply as a Driver",
      actionNote:
        "Opens WhatsApp with a prefilled driver enquiry message for our team. Sending does not create a confirmed booking or automatic onboarding.",
      whatsappDraft: [
        "Hello Victor Mobility Team,",
        "I am interested in corporate driving opportunities with Victor Mobility.",
        "",
        "Name:",
        "City:",
        "Years of driving experience:",
        "Licence category:",
        "",
        "Please let me know the next steps to discuss available opportunities.",
      ].join("\n"),
      imageSrc: "/images/driver-training/apply-as-driver.webp",
      imageAlt:
        "Indian corporate chauffeur in a white uniform standing beside a white sedan at an office porch (illustrative imagery)",
      width: 1280,
      height: 800,
    },
  ] satisfies RecruitmentPanelContent[],
};
