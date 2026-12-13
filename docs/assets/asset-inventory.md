# CDWA Media Asset Inventory

All local images reside under `client/public/assets/images/` separated from React source code.

> **Important Authenticity & Retrieval Notice:**
> - **Retrieved from Stitch Export (`stitch_cdwa_design_system_migration.zip`):** 17 unique raster assets (18 folders; `78214239_..._4b0113.png` is byte-identical to `sanda_4b0113.png` and was deduplicated).
> - **Illustrative vs Genuine Photos:** Hero/banner composites (`cdwa-hero-barabati-backdrop.png`, `cdwa-team-barabati-fort.png`, `taolu-aerial-flying-kick.png`, `taolu-sash-collage.png`) are **illustrative / AI-generated design visuals** from Stitch and must **not** be presented as genuine historical CDWA photographs. Archival team/championship/dojo photos are association/event photographs supplied in the Stitch archive.
> - **Missing Standalone Stitch Assets:** `cdwa_extended_design_media_specification.md` also references standalone files not included individually in the zip (`partners_strip.png`, `prasad_nayak.jpg`, `judges_seminar.jpg`, `taolu_sword.jpg`, `wushu_frame_sash.jpg`). Their `lh3.googleusercontent.com/aida/...` URLs inside `code.html` are auth-gated. Per SOP Section 8.4, these are explicitly logged as **Missing / Pending** below rather than silently substituted with unrelated stock photos.

---

## 1. Retrieved & Organised Assets (`client/public/assets/images/`)

| Filename | Category | Dimensions / Size | Stitch Source Reference | Intended Page / Section | Asset Status | Retrieval Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `logo/cdwa-crest-logo.jpg` | `logo` | 1254×1254 (243.3 KB) | `logo_240082.jpg/screen.jpeg` | Global Navbar, Footer, About Affiliation | Final (Official Crest) | Retrieved |
| `association/wao-archival-team-2024.jpg` | `association` | 1016×532 (80.0 KB) | `2_ccf6d2.jpg/screen.jpeg` | Home (`Who Are We?`), About (`#about-association`), News | Final (Archival Photo) | Retrieved |
| `wushu/cdwa-hero-barabati-backdrop.png` | `wushu` | 1600×893 (2092.8 KB) | `image_e691bc.png/screen.png` | Home / News Editorial Backdrop | Illustrative (Stitch Visual) | Retrieved (optimise to WebP in M1) |
| `wushu/cdwa-team-barabati-fort.png` | `wushu` | 1600×901 (2462.7 KB) | `image_1c5a98.png/screen.png` | Home / About / Wushu Banner | Illustrative (Stitch Visual) | Retrieved (optimise to WebP in M1) |
| `wushu/taolu-aerial-flying-kick.png` | `wushu` | 1600×874 (1318.7 KB) | `image_9f7b7d.png/screen.png` | Home (`Wushu in Frame`), Events Hero, Gallery | Illustrative (Stitch Visual) | Retrieved (optimise to WebP in M1) |
| `wushu/taolu-sash-collage.png` | `wushu` | 1600×221 (452.0 KB) | `image_118be2.png/screen.png` | Wushu / Gallery Collage Reference | Illustrative (Stitch Collage) | Retrieved |
| `athletes/taolu-national-games-2025.jpg` | `athletes` | 225×225 (12.4 KB) | `images_3c33a8.jpg/screen.jpeg` | Achievements / Athletes Showcase | Event Photo (38th National Games) | Retrieved |
| `dojos/pumas-cuttack-training-floor.jpg` | `dojos` | 417×238 (20.5 KB) | `1_c984a0.jpg/screen.jpeg` | Home (`Explore Dojos`), Dojos, Dojo Details, Gallery | Final (Dojo Photo) | Retrieved |
| `dojos/sanda-heavy-bag-conditioning.png` | `dojos` | 206×206 (79.6 KB) | `sanda_4b0113.png/screen.png` | Home, About Wushu (`Sanda`), Dojos, Gallery | Final (Training Photo) | Retrieved (deduped with `78214239_...`) |
| `achievements/27th-odisha-state-championship-2019.jpg` | `achievements` | 1280×421 (92.1 KB) | `ch1_d15015.jpg/screen.jpeg` | Achievements, Gallery | Final (Archival Photo) | Retrieved |
| `achievements/19th-sub-junior-national-2019.jpg` | `achievements` | 1052×774 (122.2 KB) | `3_d87a16.jpg/screen.jpeg` | Home, Achievements, Gallery | Final (Archival Photo) | Retrieved |
| `achievements/18th-junior-national-chandigarh.png` | `achievements` | 206×206 (85.7 KB) | `achieve_e631f1.png/screen.png` | Home, Achievements, Gallery | Final (Archival Photo) | Retrieved |
| `achievements/25th-sub-junior-national-2025-26.webp` | `achievements` | 1200×1599 (285.0 KB) | `chatgpt_image_dec_7_2026_09_23_03_pm_66ed5a.webp/screen.webp` | Achievements, Gallery | Final (Championship Photo) | Retrieved |
| `events/32nd-odisha-state-championship-2026.png` | `events` | 415×250 (252.7 KB) | `32nd_odisha_state_wushu_championship_pho_e448eb.png/screen.png` | Home, News, News Article, Events, Event Details, Gallery | Final (Championship Photo) | Retrieved |
| `gallery/30th-odisha-state-championship-2024.webp` | `gallery` | 1600×1200 (409.9 KB) | `ch2_3bda11.webp/screen.webp` | Home, News, News Article, Gallery | Final (Championship Photo) | Retrieved |
| `gallery/sanda-bout-winner-blue.jpg` | `gallery` | 720×960 (105.9 KB) | `4_ae0a2d.jpg/screen.jpeg` | Gallery (`All Moments` / `Training & Bouts`) | Final (Competition Photo) | Retrieved |
| `gallery/sanda-bout-winner-red.jpg` | `gallery` | 720×960 (103.0 KB) | `5_4e7750.jpg/screen.jpeg` | Gallery (`All Moments` / `Training & Bouts`) | Final (Competition Photo) | Retrieved |

---

## 2. Placeholder Assets Added for Missing Standalone Stitch Exports

The following 5 assets referenced in `cdwa_extended_design_media_specification.md` were not exported as standalone files in the Stitch zip. Clearly labelled SVG placeholder graphics have been added so Milestone 1 renders cleanly without broken images or fabricated photography until official assets are provided.

| Placeholder Filename (`client/public/assets/images/`) | Replaces Stitch Reference | Category | Intended Page / Section | Asset Status |
| :--- | :--- | :--- | :--- | :--- |
| `sponsors/partners-strip-placeholder.svg` | `images/partners_strip.png` | `sponsors` | Home (`Our Partners & Supporters`) | Temporary Placeholder (Pending official logo strip) |
| `members/prasad-nayak-placeholder.svg` | `images/prasad_nayak.jpg` | `members` | About Us (`Association Members` org chart & modal) | Temporary Placeholder (PN monogram pending portrait) |
| `events/judges-seminar-placeholder.svg` | `images/judges_seminar.jpg` | `events` | Home (`Upcoming Events` / `Latest News`), Events, Gallery | Temporary Placeholder (Pending seminar photo) |
| `wushu/taolu-sword-placeholder.svg` | `images/taolu_sword.jpg` | `wushu` | Retained for future use | Standalone export is missing; Home and About use the available illustrative `wushu/taolu-aerial-flying-kick.png` asset with a visible authenticity label. |
| `gallery/wushu-frame-sash-placeholder.svg` | `images/wushu_frame_sash.jpg` | `gallery` | Home (`Wushu in Frame`), Gallery Album | Temporary Placeholder (Pending standalone photo; panel also visible in `taolu-sash-collage.png`) |
