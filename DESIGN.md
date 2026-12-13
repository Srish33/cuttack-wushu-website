# Cuttack District Wushu Association (CDWA) — Design System (`DESIGN.md`)

**Source of Truth:** Extracted directly from the Google Stitch export archive (`stitch_cdwa_design_system_migration.zip`: `cdwa_extended_design_media_specification.md` and the 12 exported HTML screens `*_cdwa/code.html`).

> **Stitch MCP Verification Note:** Google Stitch MCP is not installed or configured in the active Antigravity environment (`mcp_config.json` is empty and no Stitch marketplace plugin is available). Design tokens, screens, and raster image assets were extracted directly from the user-supplied Stitch export package (`stitch_cdwa_design_system_migration.zip`).

---

## 1. Brand Identity & Dual-Theme Architecture

The CDWA website uses a **dual-theme editorial + athletic visual language** (`darkMode: 'class'` via `html.dark` persisted in `localStorage` under key `'cdwa-theme'`):
- **Light Mode:** Warm parchment editorial aesthetic (`#f7f2e8` primary canvas, `#fffdf7` crisp cards, `#0b1d42` deep navy ink & signature bands, `#a8131e` crimson CTAs, `#b8862d` / `#6e4a22` gold/bronze accents).
- **Dark Mode:** Deep midnight-navy athletic aesthetic (`#071329` night base, `#0b1d42` primary canvas, `#142447` secondary surface, `#1d3158` raised card surface, `#c21f2b` bright crimson CTAs, `#f5d294` / `#d6a64c` amber/gold highlights).
- **Signature Navy-Blue Bands:** Used in **both** Light and Dark modes to create high-contrast visual rhythm between sections (`from-navy via-raised to-night` in Light, `from-dark-background-secondary via-navy to-night` in Dark).

---

## 2. Colour Tokens

### 2.1 Core Palette Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `navy` | `#0b1d42` | Primary dark ink, header/footer base, dark section base |
| `raised` | `#142447` | Elevated navy surface, gradient midpoint, dark header buttons |
| `night` | `#071329` | Deepest dark-mode page base & footer gradient bottom |
| `ink` | `#171b27` | Announcement ticker bar, media scrims |
| `red` | `#a8131e` | Light-mode primary CTA crimson, live badge |
| `dark-red` | `#c21f2b` | Dark-mode primary CTA crimson |
| `rust` | `#7b1e28` | Primary CTA hover/gradient end |
| `gold` | `#b8862d` | Gold accent, achievement accent |
| `dark-gold` | `#d6a64c` | Dark-mode gold gradient end |
| `amber` | `#f5d294` | Eyebrow labels on dark bands, active nav indicator, dark-mode CTA fill |
| `warm` | `#6e4a22` | Eyebrow labels on light surfaces (`light-accent-label`) |
| `mist` | `#f7f2e8` | Light-mode primary background |
| `pale` | `#efe4d2` | Light-mode secondary background, muted body text on dark bands |
| `white` | `#fffdf7` | Warm parchment surface white (`light-surface`), text on dark |
| `slate` | `#55505a` | Light-mode secondary body text |
| `steel` | `#b9ad9b` | Muted neutral tone |
| `dark-silver` | `#d5c8b4` | Dark-mode secondary body text |
| `line` | `#e7dcc8` | Light-mode hairline borders |
| `darkline` | `#34415e` | Light-mode dark-band border |
| `dark-navy-border` | `#3b4b6c` | Dark-mode card/section borders |
| `achievement-gold-surface` | `#e8d6b2` | Medal highlight card tint |

### 2.2 Semantic Surface, Text, Border & Button Tokens

| Role | Light Mode Token & Hex | Dark Mode Token & Hex |
| :--- | :--- | :--- |
| Background Primary | `light-background-primary` (`#f7f2e8`) | `dark-background-primary` (`#0b1d42`) / `night` (`#071329`) |
| Background Secondary | `light-background-secondary` (`#efe4d2`) | `dark-background-secondary` (`#142447`) |
| Card / Surface | `light-surface` (`#fffdf7`) | `dark-surface` (`#1d3158`) |
| Text Primary | `light-text-primary` (`#0b1d42`) | `dark-text-primary` (`#f7f2e8`) |
| Text Secondary | `light-text-secondary` (`#55505a`) | `dark-text-secondary` (`#d5c8b4`) |
| Text On Dark | `light-text-on-dark` (`#fffdf7`) | `dark-text-on-dark` (`#fffdf7`) |
| Text Muted On Dark | `light-text-muted-on-dark` (`#efe4d2`) | `dark-text-muted-on-dark` (`#d5c8b4`) |
| Accent Eyebrow Label | `light-accent-label` (`#6e4a22`) | `dark-accent-label` (`#f5d294`) |
| Border Default | `light-border-default` (`#e7dcc8`) | `dark-border-default` (`#3b4b6c`) |
| Border On Dark | `light-border-on-dark` (`#34415e`) | `dark-border-on-dark` (`#3b4b6c`) |
| Button Primary | `light-button-primary` (`#a8131e`) | `dark-button-primary` (`#c21f2b`) |
| Button Secondary | `light-button-secondary` (`#0b1d42`) | `dark-button-secondary` (`#f7f2e8`) |
| Button Hover | `light-button-hover` (`#7b1e28`) | `dark-button-hover` (`#7b1e28`) |

> **Opacity rule:** Card surfaces must always use opaque surface gradients (`from-light-surface to-light-background-primary` / `from-dark-surface to-dark-background-secondary`) so dark navy section backgrounds never bleed through and compromise contrast.

---

## 3. Typography & Iconography

- **Display / Headline Font:** `"Oswald", sans-serif` (weights `600`, `700`; typically uppercase)
- **Title / Body / Label Font:** `"Inter", sans-serif` (weights `400`, `500`, `600`, `700`)
- **Iconography:** Google `Material Symbols Outlined` (`wght,FILL@100..700,0..1`, `display: block`) + crisp inline SVGs for brand social icons.

### Type Scale

| Token | Desktop Size / Line Height | Mobile Size / Line Height | Letter Spacing | Weight |
| :--- | :--- | :--- | :--- | :--- |
| `display-xl` | `64px / 68px` | `32px / 36px` (`display-xl-mobile`) | `-0.5px` (`-0.25px` mobile) | `700` |
| `display-lg` | `44px / 48px` | `28px / 32px` (`display-lg-mobile`) | `-0.25px` (`0px` mobile) | `700` |
| `headline-lg` | `34px / 38px` | `24px / 28px` (`headline-lg-mobile`) | `0px` | `700` |
| `headline-md` | `24px / 28px` | `24px / 28px` | `0px` | `700` |
| `title-lg` | `18px / 24px` | `18px / 24px` | `0px` | `700` |
| `title-md` | `15px / 22px` | `15px / 22px` | `0px` | `600` |
| `body-lg` | `15px / 24px` | `15px / 24px` | `0px` | `400` |
| `body-md` | `13px / 20px` | `13px / 20px` | `0px` | `400` |
| `label-lg` | `13px / 18px` | `13px / 18px` | `0px` | `600` |
| `label-md` | `11px / 16px` | `11px / 16px` | `0.5px` | `600` |
| `label-sm` | `10px / 14px` | `10px / 14px` | `0.8px` | `600` |

---

## 4. Spacing, Radii, Shadows & Motion

- **Spacing Tokens:**
  - `gutter-xs`: `6px`
  - `gutter-sm`: `10px`
  - `gutter-md`: `16px`
  - `gutter-lg`: `22px`
  - `gutter-xl`: `36px`
  - `card-pad`: `22px`
  - `section-y`: `54px`
  - `page-x`: `84px`
- **Container Widths:** `max-w-6xl` (`1152px`) for header and wide directories (Dojos, Gallery, FAQs), `max-w-5xl` (`1024px`) for editorial bands and footer, `px-6` horizontal padding.
- **Border Radii:** `none` (`0px`), `sm` (`2px`), `DEFAULT`/`md` (`4px`), `lg` (`6px`), `full` (`9999px` for crest, badges, pills, back-to-top).
- **Elevation & Shadows:** Subtle `shadow-sm` for cards/buttons, `shadow-md` for dark-band elevated cards, `shadow-lg` for floating tooltips and `#back-to-top`.
- **Motion Tokens:**
  - `state-change`: `120ms ease-out`
  - `surface-enter`: `200ms cubic-bezier(0.2, 0, 0, 1)`
  - `surface-exit`: `150ms cubic-bezier(0.3, 0, 1, 1)`
  - `page-fade-in`: `280ms cubic-bezier(0.22, 1, 0.36, 1)` on `<main>`
  - `dialog-in`: `220ms cubic-bezier(0.22, 1, 0.36, 1)`
  - `animate-ticker`: `34s linear infinite` (pauses on hover)
  - Respect `@media (prefers-reduced-motion: reduce)` by disabling keyframe and transition animations.

---

## 5. Layout, Navigation & Core Components

- **Sticky Header (`h-20`, `z-40`):**
  - Left: Circular CDWA crest (`w-10 h-10 rounded-full object-cover bg-white`) + `Cuttack Wushu Association`.
  - Center (`hidden lg:flex`): 9 fixed links (`Home`, `About`, `Dojos`, `Achievements`, `News`, `Events`, `Gallery`, `FAQs`, `Contact`). Active item uses `text-amber border-b-2 border-amber pb-1`.
  - Under `About`: No indicator dots or secondary shortcuts (removed per product request); Home page links provide access to the Wushu section.
  - Right: Theme toggle button (`dark_mode` / `light_mode`), `Share ›` modal button, and mobile hamburger button (`lg:hidden`) toggling an animated drawer (`#mobile-nav`) with `Escape`-key close support.
- **Global Footer:**
  - 4-column navy-to-night gradient layout:
    1. CDWA Crest + Association title & summary
    2. `EXPLORE` links (`Home`, `About`, `Dojos`, `Achievements`, `News`, `Events`, `Gallery`, `FAQs`)
    3. `GET IN TOUCH` (`Contact Association ›`, General Secretary phone, Sports Authority of India, Odisha Sports)
    4. `SOCIAL MEDIA` icon buttons
  - Bottom copyright bar.
- **Reusable Patterns:**
  - Eyebrow label (`label-sm` uppercase `light-accent-label` / `amber`) + `Oswald` uppercase section headline (`display-lg`) + `Inter` lead copy.
  - Interactive `<dialog>` / modal pattern with `aria-labelledby`, close icon button, and footer action button.
  - Back-to-top floating button (`opacity-0 pointer-events-none` until `scrollY > 360`).

---

## 6. Screen-to-Route Mapping & Coverage

| Stitch Screen | Planned React Route | Notes |
| :--- | :--- | :--- |
| `home_cdwa` | `/` | Complete (Ticker, Hero, About Preview, Wushu Preview, Explore Dojos, Featured Achievements, Latest News, Upcoming Events, Testimonials Carousel, Gallery Preview, FAQ Preview, Partners Strip) |
| `about_us_cdwa` | `/about` | Complete (Intro, Who Are We + Mission/Vision/Objectives, 3-tier Org Chart + Member Modal, In-page About Wushu, Affiliations & Cert Modal) |
| `dojos_cdwa` | `/dojos` | Complete + `#dojo-details-modal` & `#dojo-lightbox` (no instructor names displayed) |
| *(Missing separate Stitch HTML)* | `/dojos/:slug` | Dedicated Dojo Details page — implement using `#dojo-details-modal` layout & Data Fields C.1–C.3 |
| `achievements_cdwa` | `/achievements` | Complete (1994 History Milestone, Medal Summary 4-card band, 4-way filter grid + `#ach-modal`) |
| *(Missing separate Stitch HTML)* | `/achievements/:slug` | Dedicated Achievement Details page — implement using `#ach-modal` layout & Data Fields D.1 |
| `newsroom_cdwa` | `/news` | Complete (Announcements + News Articles + Category/Year filters + Video highlight strip) |
| `news_article_cdwa` | `/news/:slug` | Complete (Breadcrumb, Full editorial body, photo gallery, highlight video, related stories) |
| `events_cdwa` | `/events` | Complete (Athletic kick hero, interactive monthly calendar, selected-date fixture panel, category/time filters) |
| `event_details_cdwa` | `/events/:slug` | Complete (Metadata cards, overview, sub-events links) |
| `sub_event_cdwa` | `/events/:slug/sub-events/:subSlug` | Complete (Session overview, competition category details) |
| `gallery_cdwa` | `/gallery` | Complete (Edge-to-edge Photo Journal stage, album grid, photo lightbox, YouTube video modal) |
| *(Missing separate Stitch HTML)* | `/gallery/albums/:slug` | Dedicated Photo Album Details page — implement using `gallery_cdwa` stage + lightbox patterns |
| *(Handled via `#video-modal` in Stitch)* | `/gallery/videos/:slug` | Dedicated Video View page — implement wrapping YouTube embed + video metadata from Data Fields G.3 |
| `contact_us_cdwa` | `/contact` | Complete (Contact cards, Google Map embed, social links, inquiry form with conditional dojo fields + `#enquiry-success-modal`) |
| `faqs_cdwa` | `/faqs` | Complete (Two-column Ask a Question moderation form + Topic filter chips + `<details>` accordions) |

---

## 7. Responsive Design Observations

- **Breakpoints:** Mobile-first base -> `sm` (`640px`) -> `md` (`768px`) -> `lg` (`1024px`, desktop nav switch).
- Typography drops cleanly from `display-xl` (`64px`) to `display-xl-mobile` (`32px`) and `display-lg` (`44px`) to `display-lg-mobile` (`28px`).
- All grids collapse gracefully to 1-column stacks on mobile (`grid-cols-1 md:grid-cols-2`, `lg:grid-cols-12`), and horizontal carousels (`#testi-track`, `#home-gal-track`) use CSS scroll-snap (`snap-x snap-mandatory`) for smooth touch swiping on mobile & iOS Safari.
