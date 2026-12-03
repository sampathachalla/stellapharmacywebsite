# Color Contrast Verification

Ratios were calculated locally by converting the OKLCH tokens to clipped sRGB and applying the WCAG relative-luminance formula. The translucent glass surface composites over the paper surface and remains lighter than `paper-3`; its text ratios therefore exceed the listed `paper-3` ratios.

| Foreground | Background | Ratio | Requirement | Result |
| --- | --- | ---: | ---: | --- |
| ink | paper | 18.13:1 | 4.5:1 | Pass |
| ink | paper-2 | 16.75:1 | 4.5:1 | Pass |
| ink | paper-3 | 13.15:1 | 4.5:1 | Pass |
| ink | well | 10.77:1 | 4.5:1 | Pass |
| ink-2 | paper | 17.60:1 | 4.5:1 | Pass |
| ink-2 | paper-2 | 16.26:1 | 4.5:1 | Pass |
| ink-2 | paper-3 | 12.76:1 | 4.5:1 | Pass |
| ink-2 | well | 10.45:1 | 4.5:1 | Pass |
| muted | paper | 16.02:1 | 4.5:1 | Pass |
| muted | paper-2 | 14.80:1 | 4.5:1 | Pass |
| muted | paper-3 | 11.61:1 | 4.5:1 | Pass |
| muted | well | 9.51:1 | 4.5:1 | Pass |
| accent-ink | accent | 16.69:1 | 4.5:1 | Pass |
| accent-ink | accent-hover | 18.19:1 | 4.5:1 | Pass |
| focus | paper | 16.03:1 | 3:1 | Pass |
| rule-strong | paper | 6.57:1 | 3:1 | Pass |
