# FlyUp Line — "Sky Console" design system (public site)

Design read: an overhaul redesign of a consumer flight-quote agency site, for price-conscious leisure and family travelers. The language is an airy booking console (reference: a light, sky-blue booking dashboard with pill navigation, a glass search card, result rows and an itinerary timeline). Built with the existing native CSS and React. No new dependencies.

Dials: DESIGN_VARIANCE 7 · MOTION_INTENSITY 6 · VISUAL_DENSITY 4.

## Brand
- **Logo:** the new lowercase "flyupline" wordmark. The runway replaces the "i" and the airplane takes off at 48.75°. Source: Figma brand file, page "New Logo — Design & Exploration".
  - Inline component: `src/components/ui/Logo.jsx`. The wordmark follows `currentColor`; the accent uses `--logo-accent`.
  - Static files: `public/assets/brand/*.svg`, `public/favicon.svg`, `public/apple-touch-icon.png`.
  - `public/assets/img/logo2*.png` are re-rendered from the new logo, so emails, admin and the quote page pick it up.
- **Accent:** a single orange, `--accent #FF6200`.
  - Buttons on orange use ink text (#0F1720 on #FF6200 is about 6.6:1), never white.
  - Orange is never used for small text on white. For that, use `--accent-ink #B84300` (about 5:1).
- **Sky:** decorative only, for flight paths, timeline dots and background washes. Text never uses the light sky values.

## Tokens (scoped to `.pub`, so the admin keeps its own theme)
The public site is light only (decided 2026-12-24). Admin and `/quote` pages keep the light/dark toggle.

| Token | Value |
|---|---|
| `--sky-0` page | #EEF4FB |
| `--sky-1` wash | #DCE8F6 |
| `--card` | rgba(255,255,255,.86) |
| `--ink` text | #0F1720 |
| `--ink-2` body | #3D4A5C |
| `--ink-3` meta | #5B6878 |
| `--hair` | rgba(15,23,32,.09) |
| `--sky-line` | #7FA6D6 |
| `--accent` | #FF6200 |

- **Shape:**
  - Every interactive element is a full pill (999px).
  - Cards use 28px, inner tiles 18px and inputs 14px.
  - This rule applies everywhere.
- **Shadow:** one tier, tinted to the sky: `0 24px 60px -30px rgba(31,64,112,.35)`.

## Type
- **Jost**, the geometric sans that matches the reference, for everything on the public site.
- **Display:** Jost 500, uppercase, letter-spacing −0.01em, clamped 2.6–4.6rem, at most 2 lines.
- **H2:** Jost 500 at 2–3rem, sentence case.
- **Body:** 17px/1.65.
- Rubik stays loaded only for the admin. Satisfy and Sansita are dropped.

## Layout
- Container 1240px, with 20px gutters on mobile.
- The header is a floating glass bar 72px tall: logo, then a centred pill group with a dark active pill, then actions.
- Home uses a different layout family in each section:
  1. Hero: headline on the left, the beach photo with the animated flight path on the right, and a full-width quote console below. Below 1024px the scene is hidden so the console stays above the fold.
  2. Trust row: four claims. No payment logos (removed at the client's request).
  3. "What lands in your inbox": an example quote rendered as a real component, next to a request tracker timeline.
  4. Destinations marquee (the only marquee on the page).
  5. Bento grid of services, with a photo tile and a years tile.
  6. One rotating testimonial.
  7. FAQ: sticky heading and contact card, beside an accordion.
  8. Final call to action on an orange card.
- **Mobile (< 768px):** every multi-column layout becomes a single column. A sticky "Request a free quote" bar appears once the hero leaves the screen.

## Motion (all motion has a reason; all of it is off under reduced motion)
| Motion | Why |
|---|---|
| Logo plane takes off from the runway on load (once) | Brand moment |
| Hero flight path draws itself, and the airplane flies along it with SVG `animateMotion` | Storytelling: take-off |
| Request tracker steps light up one at a time when scrolled into view (once) | Explains the process |
| Reveal on scroll: fade-up, using the existing `Reveal` (IntersectionObserver) | Hierarchy |
| Buttons lift on hover and press on `:active` | Feedback |
| Destinations marquee pauses on hover or focus | Breadth |
| Header picks up glass after scrolling, using an IntersectionObserver sentinel instead of a scroll listener | State |

## Calls to action (one label per intent)
- **Primary:** "Request a free quote", in the orange pill everywhere.
- **Hero console submit:** "Get my free quote". It carries the trip into the quote form; it is not a second intent.
- **Secondary:** "Call an expert" (`tel:`).
- **The quote form's submit:** "Send my request".

## Content rules (verified facts only)
Use only claims the site already makes:
- 24-hour response
- 24/7 human support
- Consolidator fares
- Free, no-obligation quotes
- Payment methods: Visa, Mastercard, PayPal, Interac e-Transfer, Skrill
- "02 years"
- Phone, email and socials

Testimonials are the site's existing three, shortened, with no invented roles.

The example quote has no prices or airline brands. It is labelled "Example". Prices appear only in the customer's real quote.

## Do / Don't
- **Do** keep routes, nav labels and form field names unchanged.
- **Do** use focus rings that are visible on both the sky and the cards.
- **Do** check AA contrast on the light sky background.
- **Don't** use em-dashes in visible copy.
- **Don't** add new statistics, fake prices or airline logos.
- **Don't** use more than one marquee.
- **Don't** put an eyebrow on every section (three at most).
