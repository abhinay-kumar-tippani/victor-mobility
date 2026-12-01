export interface ServiceCardMedia {
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

/**
 * Shared service card background image mapping aligned with the updated hero slides.
 * Used by both the homepage ServicesSection and the dedicated Services pages.
 */
export const SERVICE_CARD_MEDIA: Record<string, ServiceCardMedia> = {
  "employee-transportation": {
    imageSrc: "/images/hero-services/employee-transportation-v1.webp",
    imageAlt: "Illustration of office employees arriving at work in a white Victor-branded MPV",
    objectPosition: "58% center",
  },
  "bus-shuttle-transport": {
    imageSrc: "/images/hero-services/group-travel-v1.webp",
    imageAlt: "Illustration of a driver welcoming a group aboard a white Victor-branded shuttle coach",
    objectPosition: "65% center",
  },
  "event-transportation": {
    imageSrc: "/images/hero-services/event-transportation-v1.webp",
    imageAlt: "Illustration of coordinated conference arrivals with Victor-branded vehicles and a transport coordinator",
    objectPosition: "55% center",
  },
  "airport-transfers": {
    imageSrc: "/images/hero-services/airport-transfers-v1.webp",
    imageAlt: "Illustration of airport pickup with a white Victor-branded MPV and luggage assistance",
    objectPosition: "58% center",
  },
  "chauffeur-luxury": {
    imageSrc: "/images/hero-services/chauffeur-luxury-v1.webp",
    imageAlt: "Illustration of a chauffeur holding a white Victor-branded sedan door for an executive",
    objectPosition: "58% center",
  },
  "tourism-travel": {
    imageSrc: "/images/hero-services/group-travel-v1.webp",
    imageAlt: "Illustration of travelers boarding a white Victor-branded coach for a group excursion",
    objectPosition: "65% center",
  },
  "rent-a-car": {
    imageSrc: "/images/hero-services/rent-a-car-v1.webp",
    imageAlt: "Illustration of a representative explaining a Victor-branded rental vehicle to a customer",
    objectPosition: "54% center",
  },
};
