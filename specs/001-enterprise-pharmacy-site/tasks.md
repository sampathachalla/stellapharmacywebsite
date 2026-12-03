---

description: "Task list for the Stella's Pharmacy enterprise single-page website"
---

# Tasks: Enterprise Pharmacy Website

**Input**: Design documents from `/specs/001-enterprise-pharmacy-site/` plus `MEDIA_PLACEMENT_GUIDE.md` (normative media mapping)

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md, quickstart.md

**Tests**: Not requested in the spec. No test tasks are generated. Validation follows `quickstart.md` and runs only through `/pros-test-web` (or similar) when the user explicitly asks for it.

**Organization**: Tasks are grouped by user story so each story can be built and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: The user story the task belongs to (US1–US4)
- Every task names an exact file path

## Modularity Rules (apply to EVERY task)

These rules make the code modular. Tasks must not break them.

1. **Module boundaries**: Each feature module (`src/modules/{home,prescription,services,reviews,contact}`) exposes its public API **only** through its `index.js`. Code outside a module imports `from '../modules/<name>/index.js'`, never from `components/`, `data/`, `hooks/` or `lib/` inside it.
2. **No cross-module imports**: A feature module must not import from another feature module. Composition happens only in the page composer `src/modules/home/pages/HomePage.jsx`, which may import other modules' `index.js` files.
3. **Shared is feature-agnostic**: `src/shared/**` must never import from `src/modules/**`. Shared components get business data (phone, address, nav items) through **props**.
4. **Data is separate from markup**: Content lives in `data/*.js` arrays or objects. Components map over data. Do not hard-code repeated cards or rows.
5. **One media source**: Every asset import goes through `src/shared/lib/media.js`. Components reference media by `mediaId` and resolve it with `getMedia(id)`. Asset filenames are copied exactly (spaces, parentheses and curly apostrophes `’` included).
6. **One token source**: Literal colors, font families, durations and radii exist only in `src/shared/styles/tokens.css` (mapped for Astryx in `stellaTheme.js`). Tailwind handles layout. StyleX is used only for stateful variant maps in shared UI primitives.
7. **One component per file**, named exports, `.jsx` for components and `.js` for data, hooks and helpers.
8. **Relative imports inside a module**: Inside a module, import your own files with relative paths (e.g. `../components/Hero.jsx`). Never import your own module's `index.js`; that file is only for code outside the module. This prevents import loops.

## Path Conventions

Single Vite project at the repository root: `src/app`, `src/modules`, `src/shared`, `src/assets`, `index.html`, `public/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Reduce the app to the single `/` route from the plan and create the module skeletons.

- [X] T001 Reduce `src/app/router.jsx` to one route, `<Route path="/" element={<HomePage />} />`, importing only `HomePage` from `../modules/home/index.js`. Remove the `/prescription`, `/services` and `/contact-hours` routes. Keep `BrowserRouter` in `src/app/providers.jsx` unchanged.
- [X] T002 [P] Delete `src/modules/prescription/pages/PrescriptionPage.jsx` and replace the contents of `src/modules/prescription/index.js` with a comment placeholder: `// Public API: PrescriptionDesk (added in US1)`.
- [X] T003 [P] Delete `src/modules/services/pages/ServicesPage.jsx` and replace the contents of `src/modules/services/index.js` with a comment placeholder: `// Public API: ServicesIndex (added in US2)`.
- [X] T004 [P] Delete `src/modules/contact/pages/ContactHoursPage.jsx` and replace the contents of `src/modules/contact/index.js` with a comment placeholder: `// Public API: businessInfo, ContactHours, ActionClose`.
- [X] T005 [P] Create the reviews module skeleton: `src/modules/reviews/index.js` (comment placeholder `// Public API: ReviewRail (added in US3)`), plus empty folders `src/modules/reviews/components/`, `src/modules/reviews/data/` and `src/modules/reviews/hooks/`, each holding a `.gitkeep`.
- [X] T006 [P] Write the module boundary rules (the Modularity Rules above, plus a folder diagram of `src/`) to `src/modules/README.md` so future contributors follow them.

**Checkpoint**: `npm run build` succeeds, and `/` renders the existing empty `HomePage`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Tokens, media manifest, business data, hooks, shared primitives and the page composer that every story needs.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

### Design tokens and global styles

- [X] T007 Refine `src/shared/styles/tokens.css` toward the Dose material direction while keeping all existing `--stella-*` token names. Add: a mint well surface (`--stella-color-well`), a translucent label surface (`--stella-color-glass` with alpha ≤ 0.72 and no blur glow), `--header-height` (between 3.5rem and 5rem), `--target-min: 2.75rem` (44 px), `--control-height-marketing` (2.75–3.25rem), `--duration-reveal: 800ms`, `--reveal-offset: 8px`, `--ease-reveal`, and `--z-header`, `--z-dock` and `--z-overlay`. Put the grotesk display-face decision in a `/* TODO: font licensing decision */` comment and keep Georgia as the fallback until it is approved. Then create `specs/001-enterprise-pharmacy-site/contrast.md` with a contrast-ratio table, calculated with a local script (OKLCH → sRGB → WCAG ratio): text in `ink`, `ink-2` and `muted` on `paper`, `paper-2`, `paper-3`, `well` and `glass` must reach at least 4.5:1; `accent-ink` on `accent` and `accent-hover` must reach at least 4.5:1; `focus` and `rule-strong` on `paper` must reach at least 3:1. Adjust any token that fails (FR-013).
- [X] T008 Update `src/shared/styles/base.css` with: `html { scroll-behavior: smooth; scroll-padding-top: var(--header-height); }` inside `@media (prefers-reduced-motion: no-preference)`; `[id] { scroll-margin-top: var(--header-height); }` for sections; a global `:focus-visible` outline using `--stella-color-focus` (at least 2 px, 3:1 contrast); a `.skip-link` style that is visible on focus; `@media (prefers-reduced-motion: reduce)` setting animation and transition durations to `0.01ms`; `img, video { max-width: 100%; height: auto; display: block; }`. Keep the existing `overflow-x: clip` on `html` and `body`.
- [X] T009 Map every new token from T007 that Astryx consumes (surface, focus, motion and radius) in `src/shared/styles/stellaTheme.js`. Do not add literal color values in that file.

### Media manifest (single source for all asset imports)

- [X] T010 Record the intrinsic width and height of every placed asset. Run `sips -g pixelWidth -g pixelHeight` on the PNG and GIF files, and `ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0` on `src/assets/stella_pharmacy_slow_motion.mp4`. Save the results as a table in `specs/001-enterprise-pharmacy-site/media-dimensions.md`.
- [X] T011 Generate the hero video poster with `ffmpeg -i "src/assets/stella_pharmacy_slow_motion.mp4" -frames:v 1 -q:v 3 src/assets/stella_pharmacy_slow_motion-poster.jpg`. Do not use the unused stills listed in `MEDIA_PLACEMENT_GUIDE.md`, because those need owner approval.
- [X] T012 Create `src/shared/lib/media.js`. It imports **only** the placed assets from `MEDIA_PLACEMENT_GUIDE.md`, using exact filenames, and exports a frozen `mediaById` map plus `getMedia(id)`, which throws in development when the id is unknown. Each record follows the `MediaAsset` model: `id` "Unique semantic identifier"; `src` "Existing file in `src/assets`"; `type` one of `image`, `gif` or `video`; `alt` "Meaningful for informative media; empty for decorative media"; `width` and `height` "Positive intrinsic" values from T010; `loading` "`eager` only for hero-critical media; otherwise `lazy`"; `fetchPriority` one of `high`, `auto` or `low`; `poster` "Required for hero video before production" (from T011); `placement` set to the section ID. Required records: `hero-video` and `hero-leaf` (decorative, `alt: ""`), placement `home`, both eager/high. `pharmacist`, placement `care`. `services-hero` (Futuristic Neon Healthcare HUD Panorama.png, decorative), placement `services`. `rx-prescriptions`, `rx-transfer`, `rx-delivery`, `rx-packaging` and `rx-refill`, placement `prescriptions`. `svc-immunizations`, `svc-passport`, `svc-mtm` (Medication Therapy Management Guide (1).png), `svc-dmv`, `svc-adherence`, `svc-otc` and `svc-med-sync` (the long `czNmcy1w….png` filename), placement `services`. `review-1` through `review-8` in the guide's listed order, placement `reviews`. `hours-capsule` (Blue Capsule in Scientific Setting.png), placement `contact-hours`.
- [X] T013 Generate static first-frame stills for every placed GIF into `src/assets/stills/` (e.g. `ffmpeg -i "src/assets/<name>.gif" -frames:v 1 "src/assets/stills/<name>.webp"`). Add them as `reducedMotionFallback` in `src/shared/lib/media.js`.

### Shared constants, hooks and business data

- [X] T014 [P] Create `src/shared/constants/navigation.js` exporting `navigationItems`, which follow the `NavigationItem` model: `id` "Unique, stable, lowercase identifier"; `label` "Short sentence-case label; must not wrap in primary navigation"; `href` "Same-page fragment beginning with `#`"; `priority` for order; `mobileVisible` "Must not remove essential destinations". Entries in order: `home`→`#home` "Home", `prescriptions`→`#prescriptions` "Prescriptions", `services`→`#services` "Services", `reviews`→`#reviews` "Reviews", `contact-hours`→`#contact-hours` "Contact & Hours". Also export `SECTION_IDS` derived from the same array.
- [X] T015 [P] Create `src/shared/hooks/useReducedMotionPreference.js` wrapping `useReducedMotion` from `motion/react`. It returns a boolean and falls back to `matchMedia('(prefers-reduced-motion: reduce)')` before hydration.
- [X] T016 [P] Create `src/shared/hooks/useActiveSection.js`. It takes an array of section IDs, uses one `IntersectionObserver`, and returns the active ID. It returns `null` until a section intersects, so active styling is never the only cue.
- [X] T017 Create `src/shared/components/layout/MotionPauseProvider.jsx` and `src/shared/hooks/useAnimationsPaused.js`. The provider holds `userPaused` state for the current session only (no storage) and exposes `{ paused, userPaused, togglePaused }` through context, where `paused = reducedMotion || userPaused` (reduced motion from `useReducedMotionPreference`). `useAnimationsPaused()` reads the context. Wrap `children` in `MotionPauseProvider` inside `src/app/providers.jsx` (FR-011).
- [X] T018 [P] Create `src/shared/hooks/useHashFocus.js`. On mount when `location.hash` is set, on `hashchange`, and on clicks of in-page `a[href^="#"]` links, it finds the target `[id]`, lets the scroll happen, then calls `el.focus({ preventScroll: true })`. Browser back and forward work through `hashchange`. Unknown hashes are ignored (FR-003, US4 scenario 1).
- [X] T019 [P] Create `src/modules/contact/data/businessInfo.js` exporting `businessInfo`, which follows the `BusinessInfo` model. `name` "Approved trading name" is `"Stella's Pharmacy"`. `phoneDisplay`, `phoneHref` (a `tel:` value derived from the approved number), `addressLines` and `directionsHref` are `null` or `'PENDING_APPROVAL'` until the owner supplies them; do not invent values. `hours` holds "Seven unique day entries" (`day` Monday–Sunday "each exactly once"; `opens` and `closes` as `HH:MM` strings or `null` "only when closed"; `label` "`Closed` when both times are null"), seeded from the guide: Mon–Wed and Fri 10:30–18:30, Thu 10:30–19:00, Sat 11:00–15:00, Sun Closed. `verifiedAt` is `null` ("Must be non-null before publication"). Also export `isPublishable(info)`, which returns `false` while `verifiedAt` is null or any value is pending. Export `businessInfo` and `isPublishable` from `src/modules/contact/index.js`.

### Shared UI primitives (props-only, no module imports)

- [X] T020 [P] Create `src/shared/components/ui/Button.jsx` with StyleX variant maps. `variant` is `primary`, `secondary` or `text`. `size` is `default` or `compact`. It renders `<a>` when `href` is passed and `<button type={type}>` otherwise; `type` is required for buttons. States: hover, focus-visible, active, disabled, `loading` (`aria-busy`) and forced-colors. Minimum target is `var(--target-min)`. Optional `icon` prop takes a Lucide component, rendered with `aria-hidden`. Only one filled primary recipe is allowed.
- [X] T021 Create `src/shared/components/ui/MediaFrame.jsx`. Props: `mediaId` (resolved with `getMedia`), `aspectRatio`, `priority`, `decorative`, `pausable`, `className`. Images and GIFs render `<img>` with `width`, `height`, `loading`, `fetchpriority`, `decoding="async"` and `alt` (`""` with `aria-hidden` when decorative). Video renders `<video muted playsInline loop poster>`. It autoplays only when `useAnimationsPaused().paused` is false; otherwise it shows the poster or stays paused. GIFs render their `reducedMotionFallback` still whenever `paused` is true, so the global pause stops every loop. A visible Pause/Play `<button>` (Lucide `Pause`/`Play`, `aria-label` describing the next action) appears when `pausable`. `onError` switches to a neutral tokenized placeholder that keeps the aspect ratio and never shows a success state. Video state follows `poster → playing → paused`.
- [X] T022 [P] Create `src/shared/components/ui/SectionHeading.jsx`. Props: `as` (`h1`–`h3`, required), `id`, `title`, optional one-line `lead`, `align` (`start` or `center`). No eyebrow or tracked-caps label.
- [X] T023 [P] Create `src/shared/components/ui/IconLabel.jsx`. Props: `icon` (Lucide component, `aria-hidden`), `children`, `size` from the token scale. Use one stroke width across the site.
- [X] T024 Create `src/shared/components/layout/PageSection.jsx`. Props: `id`, `labelledBy`, `tone` (`paper`, `well` or `ink`), `className`, `children`. It renders `<section id aria-labelledby tabIndex={-1}>` inside the shared container (`max-width: var(--container)`, `padding-inline: var(--gutter)`). This lets anchored navigation move focus to the section.

### Page composer

- [X] T025 Rewrite `src/modules/home/pages/HomePage.jsx` as the page composer. It renders a skip link to `#main` and `<main id="main">` in the section order from plan.md: `home` → `prescriptions` → `services` → `care` → `reviews` → `contact-hours`. Each slot is a `{/* US# slot */}` comment until its story fills it. Call `useHashFocus()` once here. Remove the placeholder StyleX and `Pill` code. This file is the **only** place allowed to import other modules' `index.js` files.

**Checkpoint**: The foundation is ready. `npm run build` passes, `/` renders an empty `<main>` with a working skip link, and `getMedia('review-8')` resolves.

---

## Phase 3: User Story 1 – Complete a prescription task (Priority: P1) 🎯 MVP

**Goal**: The first screen shows Stella's identity, a primary "Transfer a prescription" action and a call action. The Prescription Desk presents transfer, refill, delivery, prescriptions and packaging.

**Independent Test**: At 1280×800, the identity, transfer action and call action are visible without scrolling. Keyboard Tab order reaches every prescription action with visible focus. At 320 px the hero, header and mobile dock have no horizontal scroll (quickstart scenarios 1 and 2).

### Site chrome

- [X] T026 [P] [US1] Create `src/shared/components/layout/Header.jsx`. Props: `navItems`, `activeId`, `phone` (`{display, href}` or null), `brandName`. It is sticky with height `var(--header-height)` and shows a wordmark link to `#home` with an accessible name. Desktop navigation is a single line. Below 60rem it switches to a disclosure: a menu `<button aria-expanded aria-controls>` and a panel animated with Motion `AnimatePresence` (opacity and transform only, no animation under reduced motion). Escape or choosing a link closes the panel, and focus returns to the trigger. The active link gets `aria-current="location"` plus a non-color cue such as an underline. The call action renders only when `phone.href` is set; otherwise it shows "Phone pending approval". Add a "Pause animations" / "Play animations" button (Lucide `Pause`/`Play`, `aria-pressed`, at least 44 px) wired to `useAnimationsPaused().togglePaused`, visible on desktop and inside the mobile panel.
- [X] T027 [P] [US1] Create `src/shared/components/layout/MobileActionDock.jsx`. Props: `actions` (`Action[]`, maximum 2). It is fixed to the bottom and shown only below 40rem. Targets are at least 44 px. It adds `padding-bottom` on the body (or a spacer) so it never covers content. It hides when no action has a real `href`.

### Home hero

- [X] T028 [P] [US1] Create `src/modules/home/data/homeContent.js` exporting `heroContent`: a headline of 7 words or fewer, one supporting sentence with no invented claims, a `primaryAction` ("Transfer a prescription" → `#prescriptions`), a `secondaryAction` ("Call the pharmacy", whose href the composer injects from `businessInfo`), `videoMediaId: 'hero-video'` and `overlayMediaId: 'hero-leaf'`.
- [X] T029 [US1] Create `src/modules/home/components/Hero.jsx`. Props: `content`, `callHref`. Use a 5/7 grid with copy on the left (`<h1>` via `SectionHeading as="h1"`) and `MediaFrame mediaId="hero-video" priority pausable` on the right. Layer the decorative `hero-leaf` GIF on a translucent medication-label surface (`--stella-color-glass`). Run one Motion entrance (opacity plus `--reveal-offset`, within `--duration-reveal`) where primary content and actions are visible before the animation starts (FR-018), and skip it when `useAnimationsPaused().paused` is true. Export `Hero` from `src/modules/home/index.js` for outside use only. Actions use `Button` primary and secondary.

### Prescription Desk

- [X] T030 [P] [US1] Create `src/modules/prescription/data/prescriptionActions.js` exporting `prescriptionActions`, which follow the `PrescriptionAction` model: `id` "Unique action identifier"; `title` "Concise customer-facing action"; `description` "One or two short sentences"; `mediaId` referencing T012; `icon` a Lucide component, "decorative when title names the action"; `actionLabel` "Verb-led label"; `actionHref` an "Approved same-page, telephone, or external destination"; `featured` with "At most two actions lead the composition". Entries: `transfer` (`rx-transfer`, featured), `refill` (`rx-refill`, featured), `prescriptions` (`rx-prescriptions`), `delivery` (`rx-delivery`). Also export `packagingFeature` (`rx-packaging`, Multi-Dose Packaging). Telephone hrefs are `null` until approved; the component gets them through props.
- [X] T031 [P] [US1] Create `src/modules/prescription/components/PrescriptionAction.jsx`. Props: one action, `callHref`. It renders an `<article>` with `MediaFrame` (lazy), an `<h3>` title, the description and a `Button` (variant `secondary`; `text` when not featured). The action button is omitted, not faked, when the href is null.
- [X] T032 [US1] Create `src/modules/prescription/components/PrescriptionDesk.jsx`. Props: `callHref`. It renders `PageSection id="prescriptions"` with an `<h2>` and maps `prescriptionActions` into an asymmetric 2×2 grid where featured items are larger. The grid is 1 column below 40rem and 2 columns at 40–60rem. Below the grid it shows `packagingFeature` as a horizontal supporting row. Export `PrescriptionDesk` from `src/modules/prescription/index.js`.

### Composition

- [X] T033 [US1] Wire US1 in `src/modules/home/pages/HomePage.jsx`. Import `businessInfo` from `../../contact/index.js`, `PrescriptionDesk` from `../../prescription/index.js` and `navigationItems`/`SECTION_IDS` from shared. Import `Hero` with a relative path (`../components/Hero.jsx`, rule 8). Render `Header` (with `useActiveSection(SECTION_IDS)` and phone from `businessInfo`), `PageSection id="home"` containing `Hero`, then `PrescriptionDesk`, then `MobileActionDock` with Call and "Transfer Rx". Pass all business data as props. Shared components must not import modules.

**Checkpoint**: The MVP is shippable for review. Hero, header, prescription desk and mobile dock work by keyboard, by touch and with reduced motion.

---

## Phase 4: User Story 2 – Understand pharmacy services (Priority: P2)

**Goal**: The seven remaining documented services appear as a structured index with the exact media from `MEDIA_PLACEMENT_GUIDE.md`. The other five (prescriptions, transfer, delivery, packaging, refill) are already in the US1 Prescription Desk and must not be duplicated.

**Independent Test**: Each service shows its title, description and correct media. With reduced motion or a blocked asset, text stays readable and layout holds (quickstart scenarios 3, 5 and 6).

- [X] T034 [P] [US2] Create `src/modules/services/data/services.js` exporting `services`, which follow the `Service` model: `id` "Unique service identifier"; `title` "Approved service name"; `description` "Concise explanation without medical claims"; `mediaId` "Must match `MEDIA_PLACEMENT_GUIDE.md`"; `group` enum "`prescription`, `clinical`, or `convenience`"; `displayMode` enum "`featured`, `standard`, or `compact`"; `order` "Stable display order"; optional `action` "Present only when a real destination exists". Entries: Immunizations (`svc-immunizations`, clinical, featured), Medication Therapy Management (`svc-mtm`, clinical, featured), Medication Adherence (`svc-adherence`, clinical, standard), Medication Synchronization (`svc-med-sync`, prescription, standard), NYS DMV Vision Testing (`svc-dmv`, convenience, compact), Passport Photos (`svc-passport`, convenience, compact), OTC Cards (`svc-otc`, convenience, compact). Also export `servicesIntro` (heading, lead, `mediaId: 'services-hero'`).
- [X] T035 [P] [US2] Create `src/modules/services/components/ServiceItem.jsx`. Props: one service. Its layout depends on `displayMode`: `featured` shows large media above the text, `standard` shows media beside the text, and `compact` is a row with a small media thumbnail. It renders an `<h3>`, wraps long titles without clipping, and uses `MediaFrame` lazily. Text remains when media fails.
- [X] T036 [US2] Create `src/modules/services/components/ServicesIndex.jsx`. It renders `PageSection id="services"` with an `<h2>` from `servicesIntro` and the decorative `services-hero` banner (lazy). It groups `services` by `group` and sorts them by `order`, mapping each to `ServiceItem`, so the page is not twelve identical cards. Columns: 1 below 40rem, 2 at 40–60rem, and 12-column placement on desktop. Export `ServicesIndex` from `src/modules/services/index.js`.
- [X] T037 [US2] Fill the services slot in `src/modules/home/pages/HomePage.jsx` with `ServicesIndex` imported from `../../services/index.js`.

**Checkpoint**: US1 and US2 both work independently, and all 12 service media mappings are visible across the desk and the index.

---

## Phase 5: User Story 3 – Establish trust through local proof (Priority: P3)

**Goal**: A personal-care story with the pharmacist image, plus an accessible rail with all eight review graphics.

**Independent Test**: All eight reviews are reachable by touch, mouse, keyboard and screen reader. Pause/play works. With reduced motion the rail does not move on its own (quickstart scenario 5).

### Personal care story (home module)

- [X] T038 [P] [US3] Add `careStory` to `src/modules/home/data/homeContent.js`: a heading of 6 words or fewer, two short paragraphs about personalized attention, and `mediaId: 'pharmacist'`. Do not invent years, counts or credentials.
- [X] T039 [US3] Create `src/modules/home/components/PersonalCareStory.jsx`. It renders `PageSection id="care"` with a 5/7 split: `MediaFrame mediaId="pharmacist"` (lazy, informative alt) and text with an `<h2>`. It stacks below 60rem. Export it from `src/modules/home/index.js`.

### Reviews module

- [X] T040 [P] [US3] Create `src/modules/reviews/data/reviews.js` exporting `reviews`, which follow the `Review` model: `id` "Unique review identifier"; `mediaId` "One of the eight approved review graphics" (`review-1`…`review-8`); `alt` "Approved transcription or concise equivalent" (use `'Customer review — transcription pending approval'` until supplied); `order` "Stable rail order"; `sourceApproved` "Must be true before publication" (set to `false` now).
- [X] T041 [P] [US3] Create `src/modules/reviews/hooks/useReviewRail.js`. It implements the rail state machine `idle → playing → paused-by-user | paused-by-environment`. Rules: "Reduced motion initializes as `paused-by-environment`" (read from `useAnimationsPaused().paused`, which also covers the global pause); "User pause persists for the current page session"; "Focus or hover may temporarily pause but cannot override an explicit user pause". It exposes `{state, railRef, next, prev, togglePlay, pauseHandlers}`. Advancing calls `scrollBy` on the rail element (smooth only when reduced motion is off). The interval runs only while `playing` and the rail is in view.
- [X] T042 [US3] Create `src/modules/reviews/components/ReviewRail.jsx`. It renders `PageSection id="reviews"` with an `<h2>`, then a native horizontal `<ul>` rail with `scroll-snap-type: x mandatory`, `tabIndex={0}`, `role="region"` and `aria-label`. It maps `reviews` (sorted by `order`) into `<li>` items with `MediaFrame` (lazy). Below 40rem, cards peek at the edges. Previous, Next and Pause/Play are `Button` controls with Lucide icons and `aria-label`s describing the action. DOM order equals reading order. All reviews are visible at rest without auto-advance. Export `ReviewRail` from `src/modules/reviews/index.js`.
- [X] T043 [US3] Fill the `care` and `reviews` slots in `src/modules/home/pages/HomePage.jsx` with `PersonalCareStory` (relative import `../components/PersonalCareStory.jsx`, rule 8) and `ReviewRail` (from `../../reviews/index.js`).

**Checkpoint**: US1–US3 work independently, and all eight reviews are reachable and pausable.

---

## Phase 6: User Story 4 – Find location and hours (Priority: P4)

**Goal**: A Contact & Hours section with the weekly schedule, phone, address, directions and capsule image; a closing action band; and the footer. Unverified facts are visibly flagged.

**Independent Test**: The "Contact & Hours" nav link moves focus to the section. All seven days are listed as text. The phone link uses `tel:` once approved. Pending values show a visible "Pending approval" marker (quickstart scenarios 2 and 7).

- [X] T044 [P] [US4] Create `src/modules/contact/lib/hours.js` with pure helpers: `formatHoursLabel({opens, closes})` returns e.g. `10:30 AM–6:30 PM`, or `Closed` when both are null; `getTodayStatus(hours, date = new Date())` returns `{dayName, isOpenNow, label}` and handles Sunday and times outside opening hours. It has no React and no side effects.
- [X] T045 [P] [US4] Create `src/modules/contact/components/PendingValue.jsx`. Props: `value`, `fallbackLabel`. It renders the value, or a visible tokenized "Pending approval" marker with screen-reader text when the value is `null` or `'PENDING_APPROVAL'` (FR-017, US4 scenario 3).
- [X] T046 [US4] Create `src/modules/contact/components/ContactHours.jsx`. It renders `PageSection id="contact-hours"` with an `<h2>`, then the weekly schedule as a `<table>` (or `<dl>`) built from `businessInfo.hours` through `formatHoursLabel`. Today's row is highlighted with text, not color alone, via `getTodayStatus`. It shows the phone (`tel:` link), address lines and a directions `Button` (external, `rel="noopener"`) through `PendingValue`, and places `MediaFrame mediaId="hours-capsule"` (lazy) beside the schedule. It stacks below 60rem.
- [X] T047 [P] [US4] Create `src/modules/contact/components/ActionClose.jsx`. It is a short closing band that repeats the Call and Directions actions from `businessInfo`. It has no form and no fake submission (FR-016). It hides any action whose href is unapproved.
- [X] T048 [P] [US4] Create `src/shared/components/layout/Footer.jsx`. Props: `name`, `addressLines`, `phone`, `navItems`. It renders a `<footer>` with business details, section links and the current year. It takes props only, renders nothing for null values, and has no module imports.
- [X] T049 [US4] Export `ContactHours` and `ActionClose` from `src/modules/contact/index.js`, alongside the existing `businessInfo` and `isPublishable`.
- [X] T050 [US4] Fill the `contact-hours` slot in `src/modules/home/pages/HomePage.jsx` with `ContactHours` then `ActionClose`, and render `Footer` after `</main>` with props from `businessInfo` and `navigationItems`.

**Checkpoint**: All four stories are complete and every navigation anchor resolves.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T051 Update `src/shared/components/ui/MediaFrame.jsx` so GIFs also render their `reducedMotionFallback` still when the frame is out of view (Motion `useInView` with a ~200px margin). This stops all twelve GIFs from animating at once. The pause behavior already exists from T021.
- [X] T052 [P] Compress `src/assets/stella_pharmacy_slow_motion.mp4` (currently ~2.3 MB) into `src/assets/stella_pharmacy_slow_motion-web.mp4` (H.264, `-crf 28`, no audio, `-movflags +faststart`) and point `hero-video` in `src/shared/lib/media.js` to it. Keep the original file.
- [X] T053 Generate WebP versions of the placed PNGs (pharmacist, services hero, MTM, med-sync, hours capsule and the 8 reviews, currently 1.1–1.7 MB each) with `ffmpeg -i <src>.png -c:v libwebp -quality 82 <out>.webp` (add `-vf scale='min(1600,iw)':-2` to cap the width at 1600 px; `cwebp` is not installed, ffmpeg is) into `src/assets/web/`, keeping the originals and exact base names. Point the matching records in `src/shared/lib/media.js` to the WebP files and update `width`/`height`.
- [X] T054 Record the asset budget in `specs/001-enterprise-pharmacy-site/media-dimensions.md` with these limits: hero video ≤ 1.5 MB; hero poster ≤ 150 KB; total media loaded up front on the first screen (video, poster, leaf GIF) ≤ 2.5 MB; each photo WebP ≤ 300 KB and each review WebP ≤ 250 KB; each GIF ≤ 600 KB; each GIF still ≤ 120 KB. List the actual size of every placed file and flag each one over its limit for owner review.
- [X] T055 [P] Update `index.html`: `<title>Stella's Pharmacy</title>`, a meta description using no invented claims, `theme-color` from the paper token value, a favicon link, and a `<noscript>` block saying the site needs JavaScript, with the pharmacy name (FR-009).
- [X] T056 [P] Add `public/_headers` (Cloudflare Pages) with `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`, and `vercel.json` with the same rule for `/assets/(.*)`. No SPA rewrite is needed for the single `/` route.
- [X] T057 [P] Create `specs/001-enterprise-pharmacy-site/checklists/content-approval.md` listing every pending owner input: phone, address, directions URL, `verifiedAt`, the 8 review transcriptions and `sourceApproved`, the font licensing decision, service descriptions and hero copy.
- [X] T058 Remove the now-unused placeholder folders `src/modules/prescription/hooks/`, `src/modules/prescription/schemas/`, `src/modules/prescription/services/`, `src/modules/contact/services/` and the leftover `.gitkeep` files in folders that now contain code (`src/modules/*/components/.gitkeep`, `src/modules/*/data/.gitkeep`, `src/shared/**/.gitkeep`).
- [X] T059 Run a module-boundary audit from the repo root and fix every violation. `grep -rnE "from ['\"].*modules/[a-z]+/(components|data|hooks|lib)/" src` must report no hits outside a module's own folder, and `grep -rn "modules/" src/shared` must report no hits at all.
- [X] T060 Run `npm run build` and fix any missing import or asset path, especially filenames with spaces, parentheses or `’`, in `src/shared/lib/media.js`.
- [X] T061 Validate with `quickstart.md` scenarios 1–8 **only when the user asks**, through `/pros-test-web`. Report results as "not run" until then.

---

## Dependencies & Execution Order

### Phase dependencies

- **Setup (Phase 1)** has no dependencies.
- **Foundational (Phase 2)** depends on Setup and **blocks all stories**.
- **US1 (Phase 3)** depends on Foundational. It is the MVP.
- **US2, US3 and US4 (Phases 4–6)** each depend only on Foundational. They can be built in parallel with US1, but each one's final HomePage wiring task (T037, T043, T050) edits the same composer file, so run those wiring tasks one at a time.
- **Polish (Phase 7)** depends on the stories it touches. T054 runs after T052 and T053. T060 runs after all code tasks.

### Story completion order

```text
Setup → Foundational ─┬─> US1 (P1, MVP) ─┐
                      ├─> US2 (P2) ──────┤
                      ├─> US3 (P3) ──────┼─> Polish
                      └─> US4 (P4) ──────┘
```

### Within-phase dependencies

- T010 → T011 → T012 → T013 (dimensions, poster, manifest, then GIF stills).
- T012, T013 and T017 → T021 (MediaFrame resolves media, stills and the pause state).
- T007 → T009 (the theme maps the new tokens).
- T017 → T026, T029 and T041 (pause state).
- T014 and T016 → T026 (Header uses nav items and the active section).
- T018 → T025 (the composer calls `useHashFocus`).
- T019 → T033, T046, T047 and T050 (business data).
- T020–T024 → every story component.
- In each story, data and leaf components → the section component → `index.js` export → HomePage wiring.

---

## Parallel Examples

### Phase 2

```text
T014 navigation.js   T015 useReducedMotionPreference.js   T016 useActiveSection.js   T019 businessInfo.js   T018 useHashFocus.js
T020 Button.jsx      T022 SectionHeading.jsx               T023 IconLabel.jsx
→ then T017 MotionPauseProvider (after T015) and T021 MediaFrame.jsx (after T012, T013, T017)
```

### User Story 1

```text
T026 Header.jsx   T027 MobileActionDock.jsx   T028 homeContent.js   T030 prescriptionActions.js   T031 PrescriptionAction.jsx
→ then T029 Hero.jsx and T032 PrescriptionDesk.jsx → T033 wiring
```

### User Story 2

```text
T034 services.js   T035 ServiceItem.jsx  → T036 ServicesIndex.jsx → T037 wiring
```

### User Story 3

```text
T038 careStory data   T040 reviews.js   T041 useReviewRail.js  → T039 PersonalCareStory.jsx, T042 ReviewRail.jsx → T043 wiring
```

### User Story 4

```text
T044 hours.js   T045 PendingValue.jsx   T047 ActionClose.jsx   T048 Footer.jsx  → T046 ContactHours.jsx → T049 → T050 wiring
```

### Across stories (after Phase 2, with separate developers)

```text
Dev A: US1   Dev B: US2   Dev C: US3   Dev D: US4   (merge the HomePage wiring tasks one at a time)
```

---

## Implementation Strategy

### MVP first (User Story 1 only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Complete Phase 3 (US1): header, hero, prescription desk and mobile dock.
3. **Stop and validate** against quickstart scenarios 1–2 if the user asks; otherwise mark them "not run".
4. Demo or deploy a preview.

### Incremental delivery

1. Foundation, then US1 → MVP preview.
2. Add US2 (services index) → preview.
3. Add US3 (care story and reviews) → preview.
4. Add US4 (contact, hours and footer) → feature complete.
5. Polish (media optimization, hosting headers, boundary audit, build).
6. Publish **only after** every item in `checklists/content-approval.md` is approved and `businessInfo.verifiedAt` is set.

## Notes

- [P] tasks touch different files and have no incomplete dependencies.
- Unused assets listed in `MEDIA_PLACEMENT_GUIDE.md` stay unused unless the owner approves.
- No invented phone numbers, addresses, review text, metrics or credentials. Use explicit "Pending approval" states.
- Commit after each task or logical group, and stop at any checkpoint to validate a story on its own.
