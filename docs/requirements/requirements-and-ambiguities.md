# Requirements Understanding & Ambiguity Report

## 1. Project Understanding Summary

The **Cuttack District Wushu Association (CDWA)** website is an informational, promotional, and CMS-managed public web platform built on the **MERN stack with TypeScript** (`MongoDB`, `Express.js`, `React`, `Node.js`).

### Approved Scope
- Introduce CDWA (including its 1994 National Championship hosting history) and the sport of Wushu (**Taolu** and **Sanda**).
- Promote affiliated training centres (**Dojos**) with search, location filter, photo gallery, timings, and Google Maps integration (without displaying instructor names).
- Showcase **athlete achievements**, **auto-calculated medal statistics**, and association recognitions/affiliations.
- Publish **news articles**, **official announcements**, and linked **photos/highlight videos**.
- Display **upcoming & past events**, **sub-events**, and a derived **event calendar**.
- Maintain **gallery photo albums** and **embedded YouTube videos**.
- Provide **contact details**, **social media links**, **Google Maps**, a **visitor enquiry form**, **categorised FAQs**, and a **moderated visitor question form**.
- Support **Association Admin** content management in later milestones (M3–M4) strictly governed by **permission identifiers** from the Platform Admin Permission Inventory.

### Explicit Exclusions (Out of Scope)
- Student management, attendance management, fee management, athlete registration, tournament bracket/scoring management, or training-centre operations software.
- Additional user roles (no Super Admin, Platform Admin UI, or Dojo Instructor role—only **Visitor** and **Association Admin**).

---

## 2. Requirements Hierarchy Applied

1. **Revised Data Fields Document** (`Data Fields for Every Website Page and Section`): Master specification for CMS fields, types, required flags, and derived sections.
2. **Permissions Document** (`Platform Admin Permission Inventory`): Master specification for permission identifiers and access rules.
3. **Google Stitch Design** (`stitch_cdwa_design_system_migration.zip`): Visual direction, colour/typography tokens, dual-theme system, page layouts, and UI interactions.
4. **Software Development SOP (Prompt Sections 4–18)**: Architectural boundaries, 400-line file limit, milestone sequencing, Git workflow, CI checks, and verification rules.

---

## 3. Conflicts, Gaps & Ambiguities Identified

| ID | Topic | Conflict / Gap Found | Resolution / Assumption for M0–M1 |
| :--- | :--- | :--- | :--- |
| **AMB-01** | **Google Stitch MCP Availability** | Section 8.1 asks to connect Google Stitch MCP in Antigravity. Inspection confirmed `mcp_config.json` is empty (0 bytes) and no Stitch MCP plugin exists in Marketplace. Instead, the user provided `stitch_cdwa_design_system_migration.zip`. | Documented MCP unavailability in `DESIGN.md`; using the exported Stitch HTML screens, `cdwa_extended_design_media_specification.md`, and exported raster assets as the verified Stitch reference. |
| **AMB-02** | **Dojo Coach / Instructor Name** | Data Fields Section C.1 lists `Head Coach` as a required field (`Head Coach name`). However, the Prompt (Milestone 1 -> Dojos) and Stitch (`dojos_cdwa/code.html` line 349) explicitly mandate: *"Do not display instructor names in Dojo details."* | **Do not display** instructor/coach names on any public Dojo card, modal, or detail view. Keep the field optional/internal in backend schema planning (M2) unless the product owner removes it from CMS too. |
| **AMB-03** | **Missing Standalone Stitch Screens** | Prompt Milestone 1 lists 15 pages (`Dojo Details`, `Achievement Details`, `Photo Album Details`, `Video View` as separate pages), plus Stitch links to `SubEvent`. The Stitch zip includes 12 `code.html` screens and uses modals (`#dojo-details-modal`, `#ach-modal`, `#video-modal`) instead of separate HTML exports for `DojoDetails`, `AchievementDetails`, `GalleryAlbum`, and `VideoView`. | Implement **both**: dedicated React Router routes (`/dojos/:slug`, `/achievements/:slug`, `/gallery/albums/:slug`, `/gallery/videos/:slug`, `/events/:slug/sub-events/:subSlug`) **and** fast interactive modal previews where Stitch includes them, sharing the same modular detail components. |
| **AMB-04** | **Missing Standalone Stitch Image Files** | `cdwa_extended_design_media_specification.md` lists 19 image paths, and the 12 HTML screens use 19 auth-gated `lh3.googleusercontent.com/aida/...` URLs. The Stitch zip exported 18 image folders (17 unique files + 1 duplicate `sanda_4b0113.png`). Standalone files for `partners_strip.png`, `prasad_nayak.jpg`, `judges_seminar.jpg`, `taolu_sword.jpg`, and `wushu_frame_sash.jpg` were not exported individually. | Stored all 17 verified exported images in `client/public/assets/images/` and added 5 clearly labelled SVG placeholder files (`*-placeholder.svg`) logged in `docs/assets/asset-inventory.md` until official photos are supplied. **Do not** fabricate replacement photos or present illustrative graphics as genuine CDWA photographs. |
| **AMB-05** | **About Wushu Modal vs In-Page** | Data Fields Section B.2 states each discipline (`Taolu` / `Sanda`) opens in a dialogue box, while Stitch `about_us_cdwa` intentionally displays full in-page cards without modals and `home_cdwa` includes `#discipline-modal`. | Support the modal on Home preview (`discipline-modal`) and full in-page display (plus optional video/detail modal trigger) on `/about#about-wushu` so both specs are satisfied cleanly. |
| **AMB-06** | **Partners & Supporters Visibility Toggle** | Data Fields A.12 (`Show on Website?`) and Permissions A (`home_partners.hide`) define per-item visibility controls, while `cdwa_extended_design_media_specification.md` notes an always-visible strip with no show/hide toggle. | Render visible partners in M1; preserve `isVisible` boolean in data model so Association Admin can toggle individual partners in M4 while keeping the section clean. |
| **AMB-07** | **Permissions Doc Role Naming** | Permissions Inventory is titled `PLATFORM ADMIN PERMISSION INVENTORY` and notes *"The Platform Admin has access to all listed permissions..."* whereas Prompt Sections 4 & 10 mandate **only two roles**: `Visitor` and `Association Admin` (every row in the inventory already grants `Association Admin Access = Yes`). | Strictly implement **two roles only** (`Visitor` and `Association Admin`) and enforce all 66 fine-grained permission identifiers from the inventory. |
| **AMB-08** | **Contact Information Consistency** | Data Fields H.1 shows placeholder values (`Barabati Stadium Complex`, `+91 94370 00000 ?`, `contact@cuttackwushu.org ?`), whereas Stitch uses General Secretary Prasad Kumar Nayak (`+91 89085 17326`, `prasadnayak2941@gmail.com`, `Cuttack, Odisha, India`) and Pumas Cuttack (`Kalyani Nagar, Kataka, Odisha 753010`). | Use the verified public details present in Stitch where confirmed (`+91 89085 17326`, Pumas Cuttack) and clearly mark any unverified/placeholder data in data files and documentation per the "never fabricate" rule. |
| **AMB-09** | **FAQs Categories & Parents Section** | Data Fields I.1 lists 4 categories (`General`, `Admissions & Training`, `Championships & Rules`, `Membership`), while Stitch `faqs_cdwa` uses 5 visible topics (`About Wushu`, `Taolu and Sanda`, `Training Centres`, `Championships and Events`, `Association Information`) + a hidden `Parents and Supporters` section. | Align M1 UI topics with Stitch (`faqs_cdwa`) and support dynamic categories via shared dropdowns in M2–M4. |
| **AMB-10** | **Data Fields Numbering & `.env.example` Typo** | Data Fields Section A skips number `10` (jumps 9 -> 11). Existing `server/.env.example` has lowercase `port=4000` (while `index.js` reads `PORT`) and typo `CLENT_URI`. | Corrected `PORT` and `CLIENT_URI` in `.env.example` files and documented the numbering gap here. |
| **AMB-11** | **Existing JS Starter vs TS Strict Mode** | Existing `client/` uses `.jsx` (`oxlint`, no TS/Tailwind/Router/Prettier/Vitest) and `server/` uses `.js`. Prompt requires TypeScript strict mode, React Router, and `server/src/app.ts` structure. | Migrate both `client/` and `server/` to strict TypeScript in Milestone 0 while preserving the existing Express health check and Mongoose DB connection behavior. |

---

## 4. Complete Permission Identifier Inventory (66 Permissions)

Extracted verbatim from `PLATFORM ADMIN PERMISSION INVENTORY`:

- **Home:** `home_hero.view`, `home_hero.edit`, `home_quicknav.view`, `home_quicknav.create`, `home_quicknav.edit`, `home_quicknav.hide`, `home_quicknav.delete`, `home_updates.view`, `home_updates.create`, `home_updates.edit`, `home_updates.hide`, `home_updates.delete`, `home_partners.view`, `home_partners.create`, `home_partners.edit`, `home_partners.hide`, `home_partners.delete`
- **About:** `about_association.view`, `about_association.edit`, `about_wushu.view`, `about_wushu.edit`, `about_members.view`, `about_members.create`, `about_members.edit`, `about_members.hide`, `about_members.delete`, `about_testimonials.view`, `about_testimonials.create`, `about_testimonials.edit`, `about_testimonials.hide`, `about_testimonials.delete`
- **Dojos:** `dojos_directory.view`, `dojos_directory.create`, `dojos_directory.edit`, `dojos_directory.hide`, `dojos_directory.delete`, `dojos_photos.view`, `dojos_photos.create`, `dojos_photos.edit`, `dojos_photos.hide`, `dojos_photos.delete`, `dojos_map.view`, `dojos_map.edit`
- **Achievements:** `achievements_records.view`, `achievements_records.create`, `achievements_records.edit`, `achievements_records.hide`, `achievements_records.delete`, `achievements_medal_stats.view`, `achievements_medal_stats.edit`, `achievements_recognitions.view`, `achievements_recognitions.create`, `achievements_recognitions.edit`, `achievements_recognitions.hide`, `achievements_recognitions.delete`
- **News:** `news_articles.view`, `news_articles.create`, `news_articles.edit`, `news_articles.hide`, `news_articles.delete`, `news_announcements.view`, `news_announcements.create`, `news_announcements.edit`, `news_announcements.hide`, `news_announcements.delete`, `news_media.view`, `news_media.create`, `news_media.edit`, `news_media.hide`, `news_media.delete`
- **Events:** `events_records.view`, `events_records.create`, `events_records.edit`, `events_records.hide`, `events_records.delete`, `events_sub_events.view`, `events_sub_events.create`, `events_sub_events.edit`, `events_sub_events.hide`, `events_sub_events.delete`, `events_calendar.view`
- **Gallery:** `gallery_albums.view`, `gallery_albums.create`, `gallery_albums.edit`, `gallery_albums.hide`, `gallery_albums.delete`, `gallery_album_media.view`, `gallery_album_media.create`, `gallery_album_media.edit`, `gallery_album_media.hide`, `gallery_album_media.delete`, `gallery_videos.view`, `gallery_videos.create`, `gallery_videos.edit`, `gallery_videos.hide`, `gallery_videos.delete`
- **Contact:** `contact_information.view`, `contact_information.edit`, `contact_address_map.view`, `contact_address_map.edit`, `contact_social_links.view`, `contact_social_links.create`, `contact_social_links.edit`, `contact_social_links.hide`, `contact_social_links.delete`, `contact_form_config.view`, `contact_form_config.edit`, `contact_enquiries.view`, `contact_enquiries.delete`
- **FAQs:** `faqs_questions.view`, `faqs_questions.create`, `faqs_questions.edit`, `faqs_questions.hide`, `faqs_questions.delete`, `faqs_visitor_questions.view`, `faqs_visitor_questions.delete`
- **Global:** `global_navbar.view`, `global_association_identity.view`, `global_association_identity.edit`, `global_footer.view`, `global_footer.edit`, `global_dropdowns.view`, `global_dropdowns.create`, `global_dropdowns.edit`, `global_dropdowns.hide`, `global_dropdowns.delete`
