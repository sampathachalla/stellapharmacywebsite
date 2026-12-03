# Phase 0 Research: Enterprise Pharmacy Website

## Design direction

**Decision**: Preserve the existing Stella navy/green identity and refine it with Hallmark's Dose material language: warm paper, precise grotesk typography, translucent medication-organizer surfaces, restrained pharmacy green, natural imagery, and calm interaction.

**Rationale**: Dose is purpose-built for pharmacy and caregiving contexts. It creates an enterprise experience without defaulting to sterile clinical blue, wellness pastels, glassmorphism, or a generic card grid. Preserving current semantic token names avoids unnecessary theme churn.

**Alternatives considered**: Grid was too poster-like for local care; Newsprint weakened service-task clarity; replacing the current theme entirely discarded sound Astryx and token integration.

## Styling ownership

**Decision**: Use CSS tokens as the source of truth, Tailwind for layout and responsive composition, Astryx for theme integration and suitable accessible primitives, and StyleX only for reusable stateful variants.

**Rationale**: This assigns one responsibility to each installed system. Tailwind is efficient for composition; StyleX is valuable for explicit variant combinations; Astryx already provides the app theme boundary.

**Alternatives considered**: Tailwind alone discards existing Astryx integration; StyleX everywhere is verbose for page layout; Astryx everywhere would force marketing composition into a component system.

## Single-page navigation

**Decision**: Keep one `/` route and use semantic anchors for Home, Prescriptions, Services, Reviews, and Contact & Hours. Retain React Router at the app boundary.

**Rationale**: Native anchors preserve deep links, browser history, no-script behavior, and accessibility better than simulated routing.

**Alternatives considered**: Separate routes fragment the short customer journey; JavaScript-only scrolling adds code and weakens resilience.

## Media strategy

**Decision**: Keep files in `src/assets`, define feature-owned content arrays, and centralize technical metadata in a small shared media manifest. Hero media is eager/high priority; below-the-fold media is lazy. GIFs and video receive reduced-motion fallbacks.

**Rationale**: The placement guide already defines semantic ownership. A manifest prevents repeated paths and inconsistent accessibility/loading metadata without moving user assets.

**Alternatives considered**: Moving assets into modules creates a large mechanical change; one global content object removes module ownership; autoplaying every GIF harms performance and accessibility.

## Reviews presentation

**Decision**: Use a native horizontal scroll rail with scroll snapping, explicit controls, optional controlled advancement, and a static reduced-motion mode.

**Rationale**: A rail preserves all eight graphics, works with touch and keyboard, and avoids a JavaScript-dependent carousel. Accessible review transcriptions remain a publication dependency.

**Alternatives considered**: An eight-card grid makes image text too small; an infinite marquee weakens readability; a new carousel dependency is unnecessary.

## Motion strategy

**Decision**: Use Motion for one entrance sequence, mobile navigation presence, and controlled review interaction. Use CSS for micro-states. Animate only transform and opacity and keep content visible by default.

**Rationale**: The site feels polished without making motion the product. This keeps interaction complexity controlled while satisfying reduced-motion and no-script requirements.

**Alternatives considered**: Scroll-heavy choreography harms usability; no motion misses the requested character; another animation dependency is unnecessary.

## Static hosting

**Decision**: Produce a standard Vite static build deployable to Cloudflare Pages or Vercel, with the initial site served from `/` and assets generated through Vite imports.

**Rationale**: One route avoids provider-specific SPA fallbacks in the first release. Vite fingerprinting supports cacheable assets on both platforms.

**Alternatives considered**: Provider-specific deployment code reduces portability; server rendering adds complexity without a current data need.

## Privacy and healthcare boundaries

**Decision**: Do not collect prescription details or protected health information. Prescription actions use only owner-approved phone or external destinations.

**Rationale**: A general static site must not introduce healthcare-data handling or false submission behavior without an approved compliant system.

**Alternatives considered**: An unwired prescription form invites sensitive input; browser storage is insecure and provides no operational workflow.

## Resolved unknowns

All technical-context decisions are resolved. Remaining publication inputs are content approvals: verified business information, destination URLs, accessible review transcriptions, and the final font loading/licensing choice.
