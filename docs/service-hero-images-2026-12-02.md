# Service hero imagery — 2 December 2026

Owner: Codex. User request: replace inappropriate India/UAE hero illustrations with six credible corporate service scenes, using the official Victor side branding and simple Victor number-plate wordmark.

The user explicitly selected **six images**, sharing the group-travel image between India's Bus & Shuttle Transport and UAE's Tourism & City Excursions.

## Deliverables

All files are 1672 × 941. PNG masters and the exact generation/edit prompts are saved in `output/imagegen/service-heroes-2026-12-02/`. The ZIP in that directory includes all six PNG masters, six optimized WebPs and the prompt manifest. Generation used the built-in image tool, with targeted edits for the chauffeur pose and bus/event number plates. Sharp performed WebP encoding only.

| Asset in `public/images/hero-services/` | Service scene | Bytes |
| --- | --- | --- |
| `employee-transportation-v1.webp` | Office employees arriving in a white MPV | 245552 |
| `group-travel-v1.webp` | Driver welcoming travelers onto a white coach | 257776 |
| `airport-transfers-v1.webp` | Airport pickup with luggage assistance | 226468 |
| `chauffeur-luxury-v1.webp` | Chauffeur opening a sedan door for an executive | 192590 |
| `event-transportation-v1.webp` | Conference arrivals with a transport coordinator | 285812 |
| `rent-a-car-v1.webp` | Representative explaining a rental vehicle to a customer | 228316 |

The images are service illustrations, not evidence of actual Victor employees, customers, premises, fleet ownership or model availability. Existing illustrative-image captions are retained; alt text explicitly identifies illustrations. No prices, offices or availability claims were added.

## Integration

- Updated both regional slide lists in the shared `src/components/home/Hero.tsx`, preserving each region's slide order and service destinations.
- Used the original full logo and simple wordmark files as generation references, along with the existing Innova, Lexus and SML fleet illustrations.
- Mobile now shows the complete image beneath the text, rather than severely cropping a landscape photograph into a tall background. At the user's follow-up request, the original responsive hero minimum heights are restored: 720px on phones, 780px from the small breakpoint, and `calc(100vh - 4.5rem)` on desktop.
- UAE's chauffeur subtitle now reuses the existing localized general chauffeur description. This removes the hard-coded Mercedes/Maybach model list that conflicted with the new illustration and current fleet reference.
- Existing carousel interval, navigation controls and service copy otherwise remain unchanged. This was not a full carousel accessibility or service-claim audit.
- The country-selector landmark images and social-links slider are unaffected.

## Verification

Local image loading and regional mappings checked in the browser. Final production build and final desktop/mobile captures are recorded in `docs/handoff.md`.

Screenshots are saved under `docs/screenshots/service-heroes-2026-12-02/`. This milestone prepares images and local integration; it does not publish to production.
