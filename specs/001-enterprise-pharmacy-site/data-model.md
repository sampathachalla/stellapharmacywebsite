# Phase 1 Data Model: Enterprise Pharmacy Website

The website has no database. These entities describe static content objects and component contracts stored in module data files.

## NavigationItem

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Unique, stable, lowercase identifier |
| `label` | string | Short sentence-case label; must not wrap in primary navigation |
| `href` | string | Same-page fragment beginning with `#` |
| `priority` | number | Determines visual and keyboard order |
| `mobileVisible` | boolean | Must not remove essential destinations |

## PrescriptionAction

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Unique action identifier |
| `title` | string | Concise customer-facing action |
| `description` | string | One or two short sentences |
| `mediaId` | string | References a documented `MediaAsset` |
| `icon` | component reference | Lucide icon, decorative when title names the action |
| `actionLabel` | string | Verb-led label |
| `actionHref` | string | Approved same-page, telephone, or external destination |
| `featured` | boolean | At most two actions lead the composition |

## Service

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Unique service identifier |
| `title` | string | Approved service name |
| `description` | string | Concise explanation without medical claims |
| `mediaId` | string | Must match `MEDIA_PLACEMENT_GUIDE.md` |
| `group` | enum | `prescription`, `clinical`, or `convenience` |
| `displayMode` | enum | `featured`, `standard`, or `compact` |
| `order` | number | Stable display order |
| `action` | optional Action | Present only when a real destination exists |

## Review

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Unique review identifier |
| `mediaId` | string | One of the eight approved review graphics |
| `alt` | string | Approved transcription or concise equivalent |
| `order` | number | Stable rail order |
| `sourceApproved` | boolean | Must be true before publication |

## MediaAsset

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Unique semantic identifier |
| `src` | imported URL | Existing file in `src/assets` |
| `type` | enum | `image`, `gif`, or `video` |
| `alt` | string | Meaningful for informative media; empty for decorative media |
| `width` | number | Positive intrinsic width |
| `height` | number | Positive intrinsic height |
| `loading` | enum | `eager` only for hero-critical media; otherwise `lazy` |
| `fetchPriority` | enum | `high`, `auto`, or `low` |
| `poster` | optional imported URL | Required for hero video before production |
| `reducedMotionFallback` | optional imported URL | Required where the first frame is insufficient |
| `placement` | string | Section identifier from the media guide |

## BusinessInfo

| Field | Type | Rules |
| --- | --- | --- |
| `name` | string | Approved trading name |
| `phoneDisplay` | string | Approved human-readable number |
| `phoneHref` | string | `tel:` destination derived from the approved number |
| `addressLines` | string[] | Approved postal address |
| `directionsHref` | string | Approved map destination |
| `hours` | BusinessHours[] | Seven unique day entries |
| `verifiedAt` | date or null | Must be non-null before publication |

## BusinessHours

| Field | Type | Rules |
| --- | --- | --- |
| `day` | enum | Monday through Sunday, each exactly once |
| `opens` | time or null | Null only when closed |
| `closes` | time or null | Null only when closed |
| `label` | string | Readable hours string; `Closed` when both times are null |

## Action

| Field | Type | Rules |
| --- | --- | --- |
| `label` | string | Verb-led, concise, and nonwrapping |
| `href` | string | Approved fragment, `tel:`, or external URL |
| `external` | boolean | True only outside the website |
| `accessibleLabel` | string | Required when visible text lacks context |

## Relationships

- Each prescription action and service references one media asset.
- Each review references one of the eight review media records.
- Business information owns exactly seven business-hours records.
- Navigation fragments correspond to section IDs rendered by the page composer.

## State transitions

### Review rail

`idle` → `playing` → `paused-by-user` or `paused-by-environment`

- Reduced motion initializes as `paused-by-environment`.
- User pause persists for the current page session.
- Focus or hover may temporarily pause but cannot override an explicit user pause.

### Hero media

`poster` → `playing` → `paused`

- Reduced motion remains at `poster`.
- A load failure remains at the poster/fallback state.
- The visible pause control toggles `playing` and `paused`.

### Mobile navigation

`closed` ⇄ `open`

- Escape, destination selection, or focus-safe dismissal returns to `closed`.
- Focus returns to the menu trigger after explicit dismissal.
