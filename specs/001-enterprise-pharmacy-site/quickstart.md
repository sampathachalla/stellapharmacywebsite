# Quickstart Validation Guide

This guide describes how the completed feature should be validated. The planning workflow did not run these commands or tests.

## Prerequisites

- A supported current Node.js release
- Project dependencies installed locally
- Owner-approved phone, address, hours, directions URL, review transcriptions, and action destinations
- All media files listed in `MEDIA_PLACEMENT_GUIDE.md` present in `src/assets`

## Local run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build preview

```bash
npm run build
npm run preview
```

Expected outcome: Vite creates a static production build and serves the single-page site without missing imports or asset paths.

## Validation scenarios

### 1. Primary customer action

Open `/` at 1280 × 800. Confirm the pharmacy identity, short value proposition, transfer action, and call action are visible without scrolling. Activate each action and confirm it uses an approved destination.

Expected outcome: the visitor identifies a prescription action within 10 seconds and no action leads to a placeholder success state.

### 2. Section navigation

Use only the keyboard to move through header links and activate Prescriptions, Services, Reviews, and Contact & Hours.

Expected outcome: each destination is reached without a page reload, the heading is not covered by the sticky header, focus remains understandable, and every focus indicator is visible.

### 3. Media placement

Compare the page with `MEDIA_PLACEMENT_GUIDE.md`.

Expected outcome: hero, pharmacist, prescription, service, review, and hours media appear in their documented sections; unused assets are not inserted arbitrarily.

### 4. Responsive layout

Review widths at 320, 375, 768, 1280, 1440, and 1920 CSS pixels.

Expected outcome: no unintended horizontal page scroll, clipped controls, or orphaned service items; reading and focus order remain logical.

### 5. Reduced motion and media controls

Enable reduced motion, reload, and inspect the hero, service media, entrance effects, and reviews.

Expected outcome: content is immediately visible, nonessential movement does not start, and media information remains available.

### 6. Media failure resilience

Temporarily block one below-the-fold media import in a disposable validation branch, then restore it.

Expected outcome: adjacent title and description remain readable, the layout stays stable, and no false success message appears.

### 7. Content approval

Review every business fact, review transcription, destination, claim, and testimonial against owner-provided source material.

Expected outcome: zero invented or unapproved facts remain and `BusinessInfo.verifiedAt` can be populated.

### 8. Static hosting

Deploy the production output to a preview environment on the chosen provider.

Expected outcome: `/` loads directly and after refresh, Vite assets resolve, links are correct, and new deployments invalidate stale content appropriately.

## Automated validation boundary

Repository instructions prohibit test suites or browser automation unless explicitly requested. When testing is requested, use the appropriate Pros testing command rather than an ad hoc suite.
