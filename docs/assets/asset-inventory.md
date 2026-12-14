# CDWA Media Asset Inventory

All local images reside under `client/public/assets/images/` separated from React source code.

> **Important Authenticity & Retrieval Notice:**
> - **Retrieved from Stitch Export (`stitch_cdwa_design_system_migration.zip`):** 15 raster assets retained as WebP after conversion/resizing (2 unused Stitch visuals deleted during the WebP pass; 18 folders in the zip; `78214239_..._4b0113.png` is byte-identical to `sanda_4b0113.png` and was deduplicated).
> - **Illustrative vs Genuine Photos:** Hero/banner composites (`cdwa-hero-barabati-backdrop.webp`, `taolu-aerial-flying-kick.webp`) are **illustrative / AI-generated design visuals** from Stitch and must **not** be presented as genuine historical CDWA photographs. Archival team/championship/dojo photos are association/event photographs supplied in the Stitch archive.
> - **Missing Standalone Stitch Assets:** `cdwa_extended_design_media_specification.md` also references standalone files not included individually in the zip (`partners_strip.png`, `prasad_nayak.jpg`, `judges_seminar.jpg`, `taolu_sword.jpg`, `wushu_frame_sash.jpg`). Their `lh3.googleusercontent.com/aida/...` URLs inside `code.html` are auth-gated. Per SOP Section 8.4, these are explicitly logged as **Missing / Pending** below rather than silently substituted with unrelated stock photos.

---

## 1. Retrieved & Organised Assets (`client/public/assets/images/`)

| Filename | Category | Dimensions / Size | Stitch Source Reference | Intended Page / Section | Asset Status | Retrieval Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `logo/cdwa-crest-logo.webp` | `logo` | 96×96 (4.5 KB) | `logo_240082.jpg/screen.jpeg` | Global Navbar, Footer, About Affiliation | Final (Official Crest) | Retrieved (WebP) |
| `association/wao-archival-team-2024.webp` | `association` | 1016×532 (71.7 KB) | `2_ccf6d2.jpg/screen.jpeg` | Home (`Who Are We?`), About (`#about-association`), News | Final (Archival Photo) | Retrieved (WebP) |
| `wushu/cdwa-hero-barabati-backdrop.webp` | `wushu` | 1600×893 (98.0 KB) | `image_e691bc.png/screen.png` | Home / News Editorial Backdrop | Illustrative (Stitch Visual) | Retrieved (WebP optimised) |
| `wushu/taolu-aerial-flying-kick.webp` | `wushu` | 1200×656 (31.2 KB) | `image_9f7b7d.png/screen.png` | Home (`Wushu in Frame`), Events Hero, Gallery | Illustrative (Stitch Visual) | Retrieved (WebP optimised) |
| `athletes/taolu-national-games-2025.webp` | `athletes` | 225×225 (10.5 KB) | `images_3c33a8.jpg/screen.jpeg` | Achievements / Athletes Showcase | Event Photo (38th National Games) | Retrieved (WebP) |
| `dojos/pumas-cuttack-training-floor.webp` | `dojos` | 417×238 (16.3 KB) | `1_c984a0.jpg/screen.jpeg` | Home (`Explore Dojos`), Dojos, Dojo Details, Gallery | Final (Dojo Photo) | Retrieved (WebP) |
| `dojos/sanda-heavy-bag-conditioning.webp` | `dojos` | 206×206 (9.8 KB) | `sanda_4b0113.png/screen.png` | Home, About Wushu (`Sanda`), Dojos, Gallery | Final (Training Photo) | Retrieved (WebP; deduped with `78214239_...`) |
| `achievements/27th-odisha-state-championship-2019.webp` | `achievements` | 1200×395 (79.9 KB) | `ch1_d15015.jpg/screen.jpeg` | Achievements, Gallery | Final (Archival Photo) | Retrieved (WebP) |
| `achievements/19th-sub-junior-national-2019.webp` | `achievements` | 1052×774 (109.5 KB) | `3_d87a16.jpg/screen.jpeg` | Home, Achievements, Gallery | Final (Archival Photo) | Retrieved (WebP) |
| `achievements/18th-junior-national-chandigarh.webp` | `achievements` | 206×206 (12.1 KB) | `achieve_e631f1.png/screen.png` | Home, Achievements, Gallery | Final (Archival Photo) | Retrieved (WebP) |
| `achievements/25th-sub-junior-national-2025-26.webp` | `achievements` | 1200×1599 (121.4 KB) | `chatgpt_image_dec_7_2026_09_23_03_pm_66ed5a.webp/screen.webp` | Achievements, Gallery | Final (Championship Photo) | Retrieved (WebP) |
| `events/32nd-odisha-state-championship-2026.webp` | `events` | 415×250 (35.7 KB) | `32nd_odisha_state_wushu_championship_pho_e448eb.png/screen.png` | Home, News, News Article, Events, Event Details, Gallery | Final (Championship Photo) | Retrieved (WebP) |
| `gallery/30th-odisha-state-championship-2024.webp` | `gallery` | 1200×900 (118.8 KB) | `ch2_3bda11.webp/screen.webp` | Home, News, News Article, Gallery | Final (Championship Photo) | Retrieved (WebP) |
| `gallery/sanda-bout-winner-blue.webp` | `gallery` | 720×960 (99.9 KB) | `4_ae0a2d.jpg/screen.jpeg` | Gallery (`All Moments` / `Training & Bouts`) | Final (Competition Photo) | Retrieved (WebP) |
| `gallery/sanda-bout-winner-red.webp` | `gallery` | 720×960 (94.9 KB) | `5_4e7750.jpg/screen.jpeg` | Gallery (`All Moments` / `Training & Bouts`) | Final (Competition Photo) | Retrieved (WebP) |

---

## 2. Placeholder Assets Added for Missing Standalone Stitch Exports

The following 2 assets referenced in `cdwa_extended_design_media_specification.md` were not exported as standalone files in the Stitch zip. Clearly labelled SVG placeholder graphics have been added so Milestone 1 renders cleanly without broken images or fabricated photography until official assets are provided.

| Placeholder Filename (`client/public/assets/images/`) | Replaces Stitch Reference | Category | Intended Page / Section | Asset Status |
| :--- | :--- | :--- | :--- | :--- |
| `sponsors/partners-strip-placeholder.svg` | `images/partners_strip.png` | `sponsors` | Home (`Our Partners & Supporters`) | Temporary Placeholder (Pending official logo strip) |
| `events/judges-seminar-placeholder.svg` | `images/judges_seminar.jpg` | `events` | Home (`Upcoming Events` / `Latest News`), Events, Gallery | Temporary Placeholder (Pending seminar photo) |
