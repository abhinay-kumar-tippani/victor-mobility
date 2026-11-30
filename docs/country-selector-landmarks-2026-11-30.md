# Country selector landmark imagery — 30 November 2026

Owner: Codex, at the user's direct request to refine and publish the homepage images.

## Delivered change

- Replaced the country-selector vehicle illustrations with India Gate and the Downtown Dubai skyline.
- Matched muted blue-hour tones and restrained warm architectural lighting; softened India's orange cast and gave Dubai more skyline density and space above the Burj Khalifa.
- Kept a 3:2 image frame at every breakpoint, with a lighter gradient confined to the lower label area.
- Preserved the original logo, tagline, country labels and destinations: `/india` and `/coming-soon/uae`.
- Updated the customer-facing note to “Landmark imagery is illustrative.” These are generated illustrations, not documentary photographs.

## Assets and generation

Mode: built-in image generation, reference-image edit. PNG masters remain in `output/imagegen/country-cards-2026-11-30/`. Sharp was used only for WebP encoding, without changing composition.

| Production asset | Dimensions | Bytes |
| --- | --- | --- |
| `public/images/markets/india-gate-dusk-v2.webp` | 1536 × 1024 | 161154 |
| `public/images/markets/dubai-skyline-dusk-v2.webp` | 1536 × 1024 | 247916 |

### Final India edit prompt

Refine this existing India Gate image for a premium Victor Mobility website country card. Preserve the actual monument silhouette, layout, position, full monument visibility, camera perspective, open lower-left label space and 3:2 landscape dimensions. Make a subtle photographic colour correction: reduce the strong orange/yellow cast of the floodlights by about 15 percent, reveal more natural warm beige sandstone with gentle irregular shadows and believable masonry texture, slightly reduce artificial clarity/sharpening. Retain a natural muted indigo blue-hour sky and warm architectural illumination, realistic travel-editorial photograph aesthetic. Preserve people as tiny distant figures. No new objects, no vehicles, no text overlays, no logos, no exaggerated HDR, no filters, no fantastical embellishment. Keep monument top comfortably inside the frame. Produce one refined full-bleed landscape image, not a layout.

Reference: `output/imagegen/country-cards-2026-11-30/india-gate-premium-v1.png`.

### Final Dubai edit prompt

Recompose this Dubai image for the UAE country card beside a close architectural photograph of India Gate on a premium mobility website. Keep a truly photographic believable Downtown Dubai skyline, correct recognisable Burj Khalifa stepped silhouette, realistic buildings, muted indigo blue-hour sky, restrained warm architectural lights and water. Main corrections: the Burj Khalifa must have 10-12% EMPTY SKY ABOVE ITS TIP and be completely visible. Use a different plausible slightly elevated waterfront camera viewpoint where clusters of nearer skyscrapers fill the middle third of the frame, creating substantially more architectural density and visual weight and less empty sky than the reference, while the Burj remains the tallest and sits at roughly 60% across the frame. The clustered skyline should span from roughly 35-80% of image height; Burj tip at 12% of height. Water in bottom 15-20%, darker quiet bottom-left water suitable for a country label added in HTML. Realistic varied window illumination, glass reflections, fine atmospheric haze, restrained sharpness; no giant fake futuristic buildings, no duplicated landmarks, no excessive HDR, no surreal golden outlines, no added text or flag or logo, no border. Match refined luxury travel editorial photography, calm natural blue and warm white palette. Deliver a single full-bleed 3:2 landscape image, ideally 1536x1024.

Reference: `output/imagegen/country-cards-2026-11-30/dubai-skyline-premium-v1.png`.

## Verification and release

- Production build passed, including lint, type checking and generation of 71 static pages.
- Desktop 1440px and mobile 390px visually inspected; full landmarks and readable country labels confirmed.
- Width checks at 320px, 768px and 1024px found no horizontal page overflow.
- Both country links tested: India opens `/india`; UAE opens its coming-soon page.
- Local screenshots: `docs/screenshots/country-landmarks-2026-11-30/desktop-1440.jpg` and `mobile-390.jpg` (captures are ignored by the repository).
- Publish through the existing GitHub main → GoDaddy workflow for `https://victormobility.in/`. The older Vercel deployment is not the release target.
- Unrelated social-links changes are excluded from this release.
