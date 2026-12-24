# FlyUp Line: "Brand Clean" design system (public site)

Design read: an overhaul redesign of a consumer flight-quote agency site, for price-conscious leisure and family travelers. The language is a clean booking console in the logo's own colours: white canvas, logo black, one orange (chosen by the client 2026-12-24, replacing the earlier sky-blue look). References (principles only): Airbnb (one brand colour carries every CTA, photography over typographic muscle), Uber (black/white duet with pill controls), Apple (chrome recedes, one shadow, photos carry colour). Built with the existing native CSS and React. No new dependencies.

Dials: DESIGN_VARIANCE 7, MOTION_INTENSITY 6, VISUAL_DENSITY 4.

## Brand
- **Logo:** the new lowercase "flyupline" wordmark. The runway replaces the "i" and the airplane takes off at 48.75°. Source: Figma brand file, page "New Logo: Design & Exploration".
  - Inline component: `src/components/ui/Logo.jsx`. The wordmark follows `currentColor`; the accent uses `--logo-accent`.
  - Static files: `public/assets/brand/*.svg`, `public/favicon.svg`, `public/apple-touch-icon.png`.
  - `public/assets/img/logo2*.png` are re-rendered from the new logo, so emails, admin and the quote page pick it up.
- **Accent:** a single orange, `--accent #FF6200`.
  - Buttons on orange use ink text (#0F1720 on #FF6200 is about 6.6:1), never white.
  - Orange is never used for small text on white (#FF6200 on white is 3.0:1). For that, use `--accent-ink #C44800` (4.9:1). Icons and large display text may use #FF6200.
- **No blue anywhere** on the public site. Colour comes from the photos.

## Tokens (scoped to `.pub`, so the admin keeps its own theme)
The public site is light only (decided 2026-12-24). Admin and `/quote` pages keep the light/dark toggle.

| Token | Value |
|---|---|
| `--sky-0` page | #FFFFFF |
| `--sky-1` band | #F6F7F9 |
| `--tile` | #F4F5F7 |
| `--card` | #FFFFFF |
| `--ink` text | #0F1720 |
| `--ink-2` body | #3D4654 |
| `--ink-3` meta | #5B6878 |
| `--hair` | rgba(15,23,32,.08) |
| `--route` flight paths | #FF6200 |
| `--accent` | #FF6200 |
| `--accent-ink` small orange text | #C44800 |

(The `--sky-*` names are kept so shared components need no renames; they now hold neutrals.)

- **Shape:**
  - Every interactive element is a full pill (999px).
  - Cards use 28px, inner tiles 18px and inputs 14px.
  - This rule applies everywhere.
- **Surfaces:** flat. Soft #F6F7F9 bands give rhythm (how it works, testimonials, footer); cards inside them are white with no border. No glass.
- **Shadow:** ink-tinted, used only where elevation means something (console, open panels, hovered tiles): `0 30px 60px -34px rgba(15,23,32,.3)`.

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
  1. Hero, "Window seat": a departure-board headline ("NEXT STOP" over six split-flap tiles spelling a destination) on the left, an airplane window on the right showing the same destination, and the full-width quote console below with a dashed boarding-pass tear line above "Travelling for". The board and window cycle through 8 destinations the site already features (FRANCE, GREECE, EGYPT, CANADA, BRAZIL, SPAIN, MEXICO, USA) every 4.2s, with a pause button on the window. 768-1024px: smaller window, no chips. Below 768px: window hidden, board enlarged so the console stays above the fold.
  2. Trust strip: four claims between two hairlines, divided by vertical rules (not cards). No payment logos (removed at the client's request).
  3. "What lands in your inbox": an example quote rendered as a real component, next to a request tracker timeline.
  4. Destinations marquee (the only marquee on the page).
  5. Bento grid of services, with a photo tile and a years tile.
  6. One rotating testimonial.
  7. FAQ: sticky heading and a black "Still deciding?" card, beside a borderless divided accordion.
  8. Final call to action on an orange card.
- **Mobile (< 768px):** every multi-column layout becomes a single column. A sticky "Request a free quote" bar appears once the hero leaves the screen.

## Motion (all motion has a reason; all of it is off under reduced motion)
| Motion | Why |
|---|---|
| Logo plane takes off from the runway on load (once) | Brand moment |
| Window shade lifts on load to reveal the destination | Storytelling: arriving at the window seat |
| Board tiles flip only where a letter changes; window photo crossfades in sync | State: the next destination |
| Logo plane waits on the runway, then takes off along a dashed orange route around the window (SVG `animateMotion`) | Storytelling: take-off |
| Request tracker steps light up one at a time when scrolled into view (once) | Explains the process |
| Reveal on scroll: fade-up, using the existing `Reveal` (IntersectionObserver) | Hierarchy |
| Buttons lift on hover and press on `:active` | Feedback |
| Destinations marquee pauses on hover or focus | Breadth |
| Header picks up glass after scrolling, using an IntersectionObserver sentinel instead of a scroll listener | State |
| Orange reading-progress bar under the top edge (CSS scroll timeline, no JS) | Progress |
| Hero headline lines rise out of masks, in reading order | Hierarchy |
| Orange bar sweeps in under each section title when it reveals | Hierarchy |
| Trust items arrive in sequence, icons pop | Storytelling |
| Example quote: options slide in, route lines draw, plane lands in the route pill | Storytelling: the quote arriving |
| Tracker step dots ping once as they light | State |
| Bento and story photos drift slightly against the scroll (CSS view timeline) | Depth |
| Testimonial timer bar shows time to the next review, pauses with the rotation | State |
| Final CTA: a route draws across the card and a plane flies along it (CSS `offset-path`); hidden below 768px | Storytelling: take-off to close |
| Orange buttons get a light sweep on hover | Feedback |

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
- **Do** use focus rings that are visible on white, the grey bands and orange.
- **Do** check AA contrast; small orange text uses `--accent-ink`.
- **Don't** add blue, a second orange, or glass cards.
- **Don't** use em-dashes in visible copy.
- **Don't** add new statistics, fake prices or airline logos.
- **Don't** use more than one marquee.
- **Don't** put an eyebrow on every section (three at most).
