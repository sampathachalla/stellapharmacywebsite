# Placed Media Dimensions and Budget

Dimensions were measured from the source files on December 2, 2026. Budget results are completed in T054 after optimization.

| Asset | Dimensions |
| --- | ---: |
| `stella_pharmacy_slow_motion.mp4` | 1280 × 720 |
| `Animated Pharmacy Leaf Motion.gif` | 720 × 358 |
| `Pharmacist Holding Medications in Pharmacy.png` | 1086 × 1448 |
| `Futuristic Neon Healthcare HUD Panorama.png` | 1774 × 887 |
| `Animated Prescription Checklist Glow.gif` | 719 × 358 |
| `Rx Transfer Glow Animation.gif` | 402 × 414 |
| `Animated Pharmacy Delivery Showcase.gif` | 414 × 414 |
| `Multi-Dose Medication Packaging Sequence (0.25x).gif` | 484 × 494 |
| `On-Time Prescription Refills Animation.gif` | 414 × 414 |
| `Animated Pharmacy Vaccination Shield Sequence.gif` | 508 × 508 |
| `Animated Passport Photo Session (0.25x).gif` | 508 × 508 |
| `Medication Therapy Management Guide (1).png` | 1254 × 1254 |
| `NY DMV Eye Exam Sequence (0.25x).gif` | 508 × 508 |
| `Animated Medication Adherence Checklist.gif` | 414 × 413 |
| `OTC Network Pharmacy Benefits Grid (0.25x).gif` | 508 × 499 |
| `czNmcy…anBn.png` | 800 × 450 |
| `Courteous Professional Pharmacy Review.png` | 2172 × 724 |
| `Five-Star Community Pharmacy Review.png` | 2172 × 724 |
| `Five-Star Neighborhood Pharmacy Review.png` | 2178 × 722 |
| `Five-Star Personalized Pharmacy Review.png` | 2172 × 724 |
| `Five-Star Pharmacy Review.png` | 2172 × 724 |
| `Five-Star Pharmacy Testimonial.png` | 2167 × 726 |
| `Stella’s Five-Star Review Banner.png` | 2172 × 724 |
| `Stella’s Pharmacy Five-Star Review.png` | 2172 × 724 |
| `Blue Capsule in Scientific Setting.png` | 1602 × 982 |

## Tooling note

The installed FFmpeg build has no WebP encoder and macOS `sips` cannot write WebP. GIF first-frame fallbacks are therefore lossless PNGs. Production stills remain semantically equivalent and are referenced through the same media manifest.

The installed FFmpeg build does include AV1, so placed PNGs were optimized to AVIF instead of WebP. This provides the same production purpose with smaller files and current-browser support.

## Production asset budget

| Asset group | Limit | Actual | Result |
| --- | ---: | ---: | --- |
| Hero video | 1.5 MB | 347 KB | Pass |
| Hero poster | 150 KB | 54 KB | Pass |
| First-screen video + poster + leaf GIF | 2.5 MB | 929 KB | Pass |
| Optimized photographs | 300 KB each | 4–72 KB | Pass |
| Optimized reviews | 250 KB each | 15–64 KB | Pass |
| GIF animations | 600 KB each | 414–655 KB | Review: passport photo GIF is 655 KB |
| GIF stills | 120 KB each | 79–203 KB | Review: 10 PNG stills exceed 120 KB; WebP encoder unavailable |

### Placed optimized files

| File | Size |
| --- | ---: |
| `stella_pharmacy_slow_motion-web.mp4` | 347 KB |
| `stella_pharmacy_slow_motion-poster.jpg` | 54 KB |
| `Pharmacist Holding Medications in Pharmacy.avif` | 25 KB |
| `Futuristic Neon Healthcare HUD Panorama.avif` | 40 KB |
| `Medication Therapy Management Guide (1).avif` | 72 KB |
| `czNmcy…anBn.avif` | 4 KB |
| `Blue Capsule in Scientific Setting.avif` | 37 KB |
| Eight review AVIF files | 15–64 KB each |

The original source files remain untouched for future re-encoding. Items over budget are listed for owner review rather than silently discarded.
