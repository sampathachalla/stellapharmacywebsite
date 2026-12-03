# Implementation Plan: Enterprise Pharmacy Website

**Branch**: `pilotversion` | **Date**: 2026-12-02 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-enterprise-pharmacy-site/spec.md`

## Summary

Build a premium, accessible single-page website for Stella's Pharmacy using the existing React/Vite modular architecture and the exact asset placements recorded in `MEDIA_PLACEMENT_GUIDE.md`. The page prioritizes prescription actions, service discovery, authentic customer proof, and visit information. The visual system preserves the current Stella navy and pharmacy green while adopting Hallmark's Dose-inspired material direction: warm paper, green-black ink, restrained translucent medication-organizer surfaces, precise labels, natural imagery, and calm purposeful motion.

The implementation is data-driven and module-owned. Tailwind CSS handles responsive composition; existing CSS tokens remain the source of truth; Astryx provides theme context and suitable accessible primitives; StyleX is limited to shared components with meaningful state variants; Motion orchestrates a single entrance language and interactive transitions; Lucide React is the only general icon set. React Router remains at the app boundary, but the initial public experience is one route with anchor navigation.

## Technical Context

**Language/Version**: JavaScript ES modules, React 19.3, HTML5, CSS with Tailwind CSS 4.3

**Primary Dependencies**: Vite 8.4, React DOM 19.3, Tailwind CSS 4.3, Astryx Design 0.7, StyleX 0.19, Motion 14.14, Lucide React 1.86, React Router 8.5

**Storage**: Static in-repository content data and media assets; no database, authentication, or client persistence in the initial release

**Testing**: No test framework is currently installed. Validation scenarios are documented in `quickstart.md`; tests are not run during planning and future automated testing must use the repository-approved Pros test commands.

**Target Platform**: Modern evergreen browsers on mobile, tablet, and desktop; static deployment to Cloudflare Pages or Vercel

**Project Type**: Client-side static web application / marketing website

**Performance Goals**: Visible hero content within the first viewport; stable layout during media loading; smooth transform/opacity motion; responsive input within 100 ms under normal conditions; production asset budget defined before release with hero video treated as the primary optimization risk

**Constraints**: Single public route; 320–1920 px responsive range; WCAG 2.2 AA target; reduced-motion and media-failure resilience (JavaScript is required; `<noscript>` message only); no collection of protected health information; exact supplied media placement; no invented claims or testimonials; static-host-compatible routing

**Scale/Scope**: One page, five anchored navigation destinations, approximately eight major visual sections, twelve documented services, eight review graphics, one hero video, and shared site chrome

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

The repository constitution is still an unratified template and contains no enforceable project principles. No constitution gate can be evaluated against placeholders. The following active repository instructions govern this plan:

- PASS: Changes are scoped to the requested single-page website and reuse the installed stack.
- PASS: The modular architecture is preserved; no unrelated refactor or dependency is proposed.
- PASS: No credentials, protected health information, or external submission flow is introduced.
- PASS: Media, reviews, hours, and contact details must be owner-approved and cannot be invented.
- PASS: Accessibility, reduced motion, resilient fallbacks, and static-host compatibility are explicit acceptance constraints.
- PASS: Tests and browser execution are not performed during this planning workflow.

**Post-design re-check**: PASS. Phase 1 adds only static UI contracts and data structures. It introduces no backend, authentication, persistent data, or constitution conflict. The absence of a ratified constitution remains a governance gap but does not block this feature plan.

## Design Direction

### Hallmark picks

- **Shape**: Service desk, with the action in the hero and a persistent mobile action dock; the page alternates tactile service indexes, a photograph-led care story, customer proof, and a visit schedule.
- **Theme**: Dose, selected 1 of 3 because its pharmacy-specific material language supports trust and warmth without generic clinical-blue styling. Existing Stella tokens remain authoritative and absorb the theme rather than being replaced wholesale.
- **Chrome**: Quiet sticky edge-aligned header on desktop; compact wordmark, menu, and call action on mobile; mast footer with business details and section links.
- **Hero**: Stage posture. Copy occupies five columns, real pharmacy footage occupies seven, and primary actions remain visible at 1280 × 800.
- **Signature**: The real pharmacy footage framed by a translucent medication-label layer and a restrained leaf animation, creating a memorable “care desk” rather than a stock healthcare hero.
- **Material**: Real hero video, pharmacist image, twelve service media assets, eight approved review graphics, and the hours capsule image. Missing or unverified facts remain visibly pending approval; no logos, metrics, certifications, or quotes are invented.

### Page anatomy and section order

1. **Sticky Header**: Wordmark, Home, Prescriptions, Services, Reviews, Hours, and a quiet call action. Mobile navigation uses a disclosure and keeps DOM order aligned with visual order.
2. **Hero / Home**: Seven-word-or-fewer headline, one short supporting sentence, primary “Transfer a prescription” action, secondary call action, hero MP4, leaf GIF overlay, pause control, and a static fallback.
3. **Prescription Desk**: Four high-priority actions in an asymmetric 2 × 2 composition using prescription, transfer, refill, and delivery media. Multi-dose packaging follows as a supporting horizontal feature.
4. **Services Index**: Remaining services presented as a structured responsive index, not twelve identical cards. Featured services receive larger media; supporting services use compact rows. Every service retains the mapping in `MEDIA_PLACEMENT_GUIDE.md`.
5. **Personal Care Story**: A 5/7 split with the pharmacist image and concise content explaining personalized service. No invented years, counts, or credentials.
6. **Customer Reviews**: A horizontally scrollable, keyboard-operable rail containing all eight supplied review graphics. It includes previous/next controls, a visible pause/play control if automated, touch snapping, and nonmoving reduced-motion behavior.
7. **Contact & Hours**: A schedule-led composition with weekly hours, phone, address, directions action, and the blue capsule image. Business facts require approval before publication.
8. **Action Close & Footer**: A practical close repeating the primary contact choices without a fake form, followed by the business-information footer.

### Responsive behavior

- Use one centered container and a twelve-column desktop grid; reduce to six columns on tablet and one reading column on mobile.
- Below 60 rem, split layouts stack in reading order, pinned behavior is disabled, service groups become one or two columns, and navigation moves into a disclosure.
- Below 40 rem, service items become one column, review cards use an edge-peeking rail, and the mobile action dock exposes Call and Transfer Rx.
- Only intentional rails may scroll horizontally. `html` and `body` retain `overflow-x: clip`.
- Typography uses fluid tokenized steps with a 16 px minimum body size and 44–52 px marketing controls.

### Motion system

- One orchestrated initial reveal using opacity and an 8 px vertical transform, completed within 800 ms.
- Hover/press feedback is limited to interactive controls and uses transform, opacity, or tokenized color transitions.
- Service GIFs do not become simultaneous visual noise: only media in or near the viewport plays when technically controllable; otherwise static poster treatments and reduced-motion alternatives are used.
- The hero video is muted, inline, looped only with a poster and visible pause control; it stops or is replaced when reduced motion is requested.
- Reviews pause on hover, focus, user request, and reduced motion. Content is visible without animation or JavaScript-dependent hidden states.
- No parallax, scroll-scrubbing, cursor effects, bouncing, image zoom-on-hover, or auto-rotation without controls.

### Library responsibilities

| Library | Responsibility | Guardrail |
| --- | --- | --- |
| Tailwind CSS | Grid, flex, responsive breakpoints, spacing, sizing, alignment, and limited utility composition | Values resolve to shared tokens; avoid arbitrary values where a token exists |
| Astryx | Existing `Theme` provider and suitable accessible interaction primitives after confirming their exported API | Do not wrap every static element in a library component |
| StyleX | Shared component variants where state combinations are clearer as static style maps | Do not duplicate Tailwind page-layout rules or introduce a second token source |
| Motion | Mobile navigation presence, controlled review movement, and the single page reveal | Transform and opacity only; always define reduced-motion behavior |
| Lucide React | Navigation, phone, map, clock, prescription, delivery, and accessibility-control icons | One icon family, one stroke language, icons sized on the library grid |
| React Router | App boundary and future route compatibility | Initial experience remains one `/` route with semantic anchor navigation |

### Design-system refinements

- Keep `src/shared/styles/tokens.css` as the single token authority. Refine the display face toward a modern grotesk while preserving Stella green/navy recognition; font loading and licensing require a production decision before implementation.
- Every literal color and font family remains in the token/theme layer. Components consume semantic tokens.
- Use warm paper, pale mint wells, green-black/navy ink, pharmacy-green controls, hairline rules, and restrained translucent surfaces. Avoid glassmorphism, purple/blue gradients, glow effects, nested cards, and generic icon tiles.
- Use one primary filled-button recipe, one container width, one shared column gap below the hero, and one radius per nesting level.

## Modular Architecture Plan

```text
src/
├── app/
│   ├── App.jsx
│   ├── providers.jsx
│   └── router.jsx
├── modules/
│   ├── home/
│   │   ├── components/
│   │   │   ├── Hero.jsx
│   │   │   └── PersonalCareStory.jsx
│   │   ├── data/homeContent.js
│   │   ├── pages/HomePage.jsx
│   │   └── index.js
│   ├── prescription/
│   │   ├── components/
│   │   │   ├── PrescriptionDesk.jsx
│   │   │   └── PrescriptionAction.jsx
│   │   ├── data/prescriptionActions.js
│   │   └── index.js
│   ├── services/
│   │   ├── components/
│   │   │   ├── ServicesIndex.jsx
│   │   │   └── ServiceItem.jsx
│   │   ├── data/services.js
│   │   └── index.js
│   ├── reviews/
│   │   ├── components/ReviewRail.jsx
│   │   ├── data/reviews.js
│   │   └── index.js
│   └── contact/
│       ├── components/ContactHours.jsx
│       ├── data/businessInfo.js
│       └── index.js
├── shared/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── PageSection.jsx
│   │   │   └── MobileActionDock.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── MediaFrame.jsx
│   │       ├── SectionHeading.jsx
│   │       └── IconLabel.jsx
│   ├── hooks/
│   │   ├── useReducedMotionPreference.js
│   │   └── useActiveSection.js
│   ├── lib/media.js
│   ├── constants/navigation.js
│   └── styles/
│       ├── tokens.css
│       ├── base.css
│       ├── index.css
│       └── stellaTheme.js
├── assets/
└── main.jsx
```

**Structure Decision**: Preserve the current single-project, feature-module architecture. `HomePage` becomes the page composer for the one public route and imports module sections through their `index.js` boundaries. Feature-owned data and components remain inside their modules; only reusable layout, primitives, hooks, and media helpers live under `shared`. Add a reviews module because reviews have their own content, behavior, and accessibility contract.

## Media Placement Plan

- Hero video and leaf animation remain in Home hero.
- Pharmacist image remains in the personalized-care story.
- Prescription, transfer, refill, delivery, and packaging assets remain in the prescription desk.
- The seven remaining documented service assets remain in the services index with their exact mapping.
- All eight review graphics remain together in the review rail.
- The blue capsule image remains in Contact & Hours.
- Assets marked unused in `MEDIA_PLACEMENT_GUIDE.md` remain unused unless the owner approves a substitution.
- A shared media manifest records source, type, intrinsic dimensions, alt text, poster/fallback, loading priority, and reduced-motion behavior without moving the files out of `src/assets`.

## Project Structure

### Documentation (this feature)

```text
specs/001-enterprise-pharmacy-site/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-contract.md
├── checklists/
│   └── requirements.md
└── tasks.md                  # Created later by /speckit-tasks
```

### Source Code (repository root)

The concrete target layout is documented in **Modular Architecture Plan** above and extends the existing `src/app`, `src/modules`, `src/shared`, and `src/assets` structure without adding a backend or second project.

## Implementation Sequence

1. Refine tokens and global foundations without changing page content.
2. Build shared primitives and layout chrome with all interaction states.
3. Compose the hero first and validate its fold, fallbacks, focus order, and motion contract.
4. Implement prescription and service data manifests, then their section compositions.
5. Implement the personal-care story and review rail.
6. Implement approved contact/hours data, the schedule composition, action close, and footer.
7. Add media optimization, static hosting configuration, document metadata, and resilience behavior.
8. Use repository-approved Pros testing commands only when the user explicitly requests validation.

## Complexity Tracking

No constitution violations or architectural exceptions require justification. The existing modular structure and installed dependencies are sufficient.
