# Stella's Pharmacy Media Placement Guide

This document records where the media in `src/assets` appears on the current Squarespace website. Use it as the placement reference while rebuilding the site in React.

- Reference site: <https://www.stellas-pharmacy.com/>
- Audited: December 2, 2026
- Pages reviewed: Home, Services, and Hours
- Scope: images, GIFs, video, and customer-review graphics

## Global layout

The site uses a simple three-page structure with the same header and footer throughout:

1. Header navigation: Home, Services, Hours
2. Page-specific content and media
3. Footer with the pharmacy address and phone number

The header and footer do not use separate image assets.

## Home page

Reference URL: <https://www.stellas-pharmacy.com/>

| Section | Asset | Placement and purpose |
| --- | --- | --- |
| Hero | `src/assets/stella_pharmacy_slow_motion.mp4` | Full-width background video at the top of the page. The local MP4 is the matching pharmacy-shelves footage. |
| Hero overlay | `src/assets/Animated Pharmacy Leaf Motion.gif` | Branded animated graphic layered in the hero area. |
| Personalized and Efficient Service | `src/assets/Pharmacist Holding Medications in Pharmacy.png` | Large pharmacist image beside the introductory text about personalized attention and the pharmacy's experience. |
| What Our Customers Are Saying | Eight review PNGs listed below | Horizontal customer-review carousel. The live site embeds these through a separate carousel and includes a pause control. |

The “Our Commitment to Provide Exceptional Care” section is text-led and does not use a separate image.

### Review carousel assets

All eight review graphics in the asset folder are used together in the Home-page review carousel:

1. `src/assets/Courteous Professional Pharmacy Review.png`
2. `src/assets/Five-Star Community Pharmacy Review.png`
3. `src/assets/Five-Star Neighborhood Pharmacy Review.png`
4. `src/assets/Five-Star Personalized Pharmacy Review.png`
5. `src/assets/Five-Star Pharmacy Review.png`
6. `src/assets/Five-Star Pharmacy Testimonial.png`
7. `src/assets/Stella’s Five-Star Review Banner.png`
8. `src/assets/Stella’s Pharmacy Five-Star Review.png`

For the React version, place these in an accessible carousel in the Home reviews section. Preserve a visible pause/play control and stop automatic motion when the user has enabled reduced motion. When review text is available, render it as HTML instead of relying only on text embedded in an image.

## Services page

Reference URL: <https://www.stellas-pharmacy.com/services-store>

The page starts with a wide hero, followed by a two-column grid of service cards. Each service uses the media shown below.

| Position in current grid | Service | Asset |
| --- | --- | --- |
| Hero | Services introduction | `src/assets/Futuristic Neon Healthcare HUD Panorama.png` |
| Row 1, left | Prescriptions | `src/assets/Animated Prescription Checklist Glow.gif` |
| Row 1, right | Transfer Prescriptions | `src/assets/Rx Transfer Glow Animation.gif` |
| Row 2, left | Free Delivery | `src/assets/Animated Pharmacy Delivery Showcase.gif` |
| Row 2, right | Multi-Dose Packaging | `src/assets/Multi-Dose Medication Packaging Sequence (0.25x).gif` |
| Row 3, left | Refill Prescriptions | `src/assets/On-Time Prescription Refills Animation.gif` |
| Row 3, right | Immunizations | `src/assets/Animated Pharmacy Vaccination Shield Sequence.gif` |
| Row 4, left | Passport Photos | `src/assets/Animated Passport Photo Session (0.25x).gif` |
| Row 4, right | Medication Therapy Management | `src/assets/Medication Therapy Management Guide (1).png` |
| Row 5, left | NYS DMV Vision Testing | `src/assets/NY DMV Eye Exam Sequence (0.25x).gif` |
| Row 5, right | Medication Adherence | `src/assets/Animated Medication Adherence Checklist.gif` |
| Row 6, left | OTC Cards | `src/assets/OTC Network Pharmacy Benefits Grid (0.25x).gif` |
| Row 6, right | Medication Synchronization | `src/assets/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0zNzNiYXRjaDE1LXByZXNlbnRhdGlvbi0wNC0yMTcta3pwaGk2YXkuanBn.png` |

The live Medication Synchronization image is served by Squarespace under the generated name `imgg-gg3p-BC-DQ--C-adb238ec.png`. The long local filename above is its visual match: the blue capsule banner with a faint medical/technology overlay.

## Hours page

Reference URL: <https://www.stellas-pharmacy.com/hours>

| Section | Asset | Placement and purpose |
| --- | --- | --- |
| Hours content | `src/assets/Blue Capsule in Scientific Setting.png` | Large supporting image/background beside the opening-hours list. |

The live hours displayed during this audit were:

| Day | Hours |
| --- | --- |
| Monday | 10:30 AM–6:30 PM |
| Tuesday | 10:30 AM–6:30 PM |
| Wednesday | 10:30 AM–6:30 PM |
| Thursday | 10:30 AM–7:00 PM |
| Friday | 10:30 AM–6:30 PM |
| Saturday | 11:00 AM–3:00 PM |
| Sunday | Closed |

Treat the hours as content that may change; verify them before publishing the React site.

## Assets not used on the current live pages

The following local assets were not found on the Home, Services, or Hours pages during this audit. Keep them available as alternatives, but do not place them merely to reproduce the current site.

- `src/assets/360_F_1104661383_TZEjwWJQCCaivGJtXr5g2ngKffQHW1V1.jpg`
- `src/assets/360_F_874292456_edqbBQJVeUzZ1y2Fai3YXHChqhEnfHl9.jpg`
- `src/assets/Animated Pharmacy Waves and Rx Essentials.gif`
- `src/assets/Futuristic Neon Healthcare HUD.png`
- `src/assets/Glossy Blue Pills and Capsules.png`
- `src/assets/Intro_Shelves.png`
- `src/assets/Medication Therapy Management Guide (2).png`
- `src/assets/Modern Pharmacy Hero with Rx Cross.png`
- `src/assets/Modern Pharmacy Wellness Wave.png`
- `src/assets/Pharmaceutical industry. _ Image Credit_ Africa Studio - stock.adobe.com .avif`
- `src/assets/Pharmacy Wave and Floating Leaves Animation.gif`
- `src/assets/Stella’s Friendly Pharmacy Consultation (0.25x).gif`
- `src/assets/images (1).jpeg`
- `src/assets/images.jpeg`
- `src/assets/istockphoto-2265980898-612x612.jpg`
- `src/assets/pills-tablets-showcased-abstract-background-perfect-visual-medicinethemed-projects_1164591-16445.avif`
- `src/assets/pngtree-blur-pharmacist-taking-medicine-from-shelf-in-pharmacy-image_15649362.jpg`
- `src/assets/pngtree-medical-stethoscope-healthcare-concept-pharmaceutical-drugs-image_16902005.jpg`
- `src/assets/pngtree-medical-supplies-and-pills-on-a-blue-surface-image_21653363.webp`

## React implementation notes

- Keep page-specific media with the corresponding module: Home media on Home, service media in the Services grid, and the capsule image on Hours.
- Create one data array for service cards containing `title`, `description`, `media`, `mediaType`, and `alt` rather than hard-coding twelve repeated card blocks.
- Create one data array for reviews and map it into the carousel.
- Use `<video autoPlay muted loop playsInline>` for the hero video, with a static poster/fallback image and reduced-motion handling.
- Give every informative image meaningful alternative text. Use empty `alt=""` only for decorative imagery.
- Lazy-load media below the fold. Do not lazy-load the hero's main visual.
- Preserve each filename exactly when importing it; several filenames contain spaces, parentheses, and curly apostrophes.
- Optimize large PNG/GIF files before production where doing so does not visibly reduce quality. Vercel and Cloudflare Pages will serve these static Vite assets, but they do not remove the need to control transfer size.

Example Vite import:

```jsx
import prescriptionsAnimation from '../../../assets/Animated Prescription Checklist Glow.gif'

<img
  src={prescriptionsAnimation}
  alt="Prescription preparation checklist"
  loading="lazy"
/>
```

The exact relative path depends on the component location. If many components need these assets, a small media manifest can provide consistent imports and metadata later.
