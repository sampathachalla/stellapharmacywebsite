# UI Contract: Enterprise Pharmacy Single Page

## Public route

| Route | Purpose | Required behavior |
| --- | --- | --- |
| `/` | Complete Stella's Pharmacy customer website | Renders all required sections in semantic document order |

No additional public route is required for the initial release.

## Section contract

| Section ID | Navigation label | Owning module | Required content |
| --- | --- | --- | --- |
| `home` | Home | `modules/home` | Hero identity, value proposition, prescription action, call action, hero video and leaf media |
| `prescriptions` | Prescriptions | `modules/prescription` | Transfer, refill, delivery, packaging, and prescription media |
| `services` | Services | `modules/services` | Complete documented service index and corresponding media |
| `reviews` | Reviews | `modules/reviews` | Eight review graphics and accessible rail controls |
| `contact-hours` | Contact & Hours | `modules/contact` | Approved hours, phone, address, directions, and capsule image |

Each section MUST render as a semantic section with an accessible heading, accept focus after anchored navigation, account for the sticky header using scroll margin, and remain readable when media or animation is unavailable.

## Shared component contracts

### Button

- Variants: `primary`, `secondary`, `text`.
- Sizes: `default` and `compact` only.
- States: default, hover, focus-visible, active, disabled, loading, visited where applicable, and high-contrast adaptation.
- A button requires `type`; a link styled as a button requires a real `href`.
- Only one filled primary recipe exists across the page.

### MediaFrame

- Inputs: media record, aspect ratio, priority, class name, pause capability, and decorative flag.
- Images provide intrinsic width, height, and loading behavior.
- Video provides poster, muted/inline attributes, pause state, and reduced-motion fallback.
- Load failure preserves layout and adjacent text; it never prints a false success state.

### SectionHeading

- Inputs: heading level, title, optional one-line lead, and alignment.
- No generic eyebrow or tracked-cap label.
- Titles stay within six words where content approval permits.
- Heading hierarchy advances without skipped levels.

### Header

- Desktop navigation is one line and 56–80 px tall.
- Mobile navigation is a disclosure controlled by a button with expanded state.
- Active styling cannot be the only navigation cue.
- The logo links to `#home` and has an accessible name.

### ReviewRail

- All eight reviews are reachable by touch, mouse, keyboard, and assistive technology.
- Automatic movement, if enabled, pauses on hover, focus, reduced motion, and explicit user request.
- Previous/next controls announce purpose; pause/play announces current action.
- DOM order equals reading order.

## Media contract

The service-to-asset mappings in `MEDIA_PLACEMENT_GUIDE.md` are normative. A substitution requires owner approval and an update to both the guide and feature data.

## Accessibility contract

- WCAG 2.2 AA is the target.
- Body text is at least 16 px; interactive targets are at least 44 × 44 CSS px.
- Body contrast is at least 4.5:1; large text, icons, focus indicators, and field edges are at least 3:1.
- Every interactive element receives an immediate visible focus indicator.
- Motion is nonessential, content is visible at rest, and reduced-motion behavior is complete.
- Review image text requires approved equivalent accessible text before publication.

## Content and privacy contract

- No prescription details, health information, or contact messages are collected initially.
- No form may claim submission without a connected approved endpoint.
- Hours, phone, address, destination URLs, review text, and healthcare claims require owner approval.
- No invented metrics, testimonials, certifications, partners, or guarantees are permitted.

## Hosting contract

- Production output is static and works from Vite-generated asset URLs.
- The root route loads on Cloudflare Pages and Vercel.
- Future public routes require explicit SPA fallback/rewrite configuration before completion.
