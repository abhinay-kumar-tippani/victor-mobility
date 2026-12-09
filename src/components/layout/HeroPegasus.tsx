import Image from "next/image";

/**
 * Brand Pegasus emblem rendered on the right side of the About Us and Services
 * dark-indigo hero sections. Sized to ~92-94% of the hero height without
 * altering section height, padding, or text layout.
 */
export default function HeroPegasus() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-7xl -translate-x-1/2 overflow-hidden"
    >
      <div className="absolute right-14 top-1/2 aspect-[676/848] h-[90%] -translate-y-1/2 opacity-[0.12] sm:right-20 sm:h-[92%] sm:opacity-[0.14] lg:opacity-[0.16] xl:right-[88px] xl:h-[94%] xl:opacity-95">
        <Image
          src="/images/brand/victor-pegasus-white.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 767px) 315px, (max-width: 1279px) 330px, 340px"
          className="object-contain"
        />
      </div>
    </div>
  );
}
