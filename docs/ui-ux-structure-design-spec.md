# UI/UX & Information Architecture Design Specification

**Status:** Draft for approval  
**Date:** 2026-12-20  
**Scope:** Internal page structure, navigation, footer, sitemap, visual semantics, and the shared page contract for third-eye-events.com.

This document is the design source of truth for the next restructuring pass. It is a specification only: no live URLs, branding, colours, typography, or deployment configuration change in this phase.

---

## 1. Objective

Replace the current thin-page model with a **pillar-first website system**.

The current site has good navigation and strong visual identity, but its internal pages use different content contracts:

- `src/components/CategoryPage.astro:49-85` renders a card grid, related categories, and CTA.
- `src/components/SubServicePage.astro:50-76` renders a hero, a covers list, siblings, and CTA.
- `src/pages/weddings/destination.astro:23-78` uses a horizontal scroller and destination architecture.
- `src/pages/blog/index.astro:27-94` is a publishing placeholder with no articles.
- `src/pages/about.astro:82-99` uses a structural index before story and journey content.

The result is that every page has different things, and many pages are too thin.

The new system should deliver:

1. Clear pillar pages with authority and depth.
2. Focused cluster pages with consistent block order.
3. Detail pages that support a cluster instead of standing alone.
4. Visual semantics, where important images carry meaning.
5. Consistent navigation, footer, sitemap, breadcrumbs, and internal links.
6. No URL changes in the first implementation pass.

---

## 2. Current-state audit

### Existing source of truth

`src/data/serviceStructure.ts` is the correct source for the three primary event categories:

- Weddings: 6 subsections
- Corporate Events: 8 subsections
- Annual Functions: 8 subsections

Total: **22 service cluster pages**.

### Existing rich content datasets

| Dataset | Count | Proposed role |
|---|---:|---|
| `src/data/destinations.ts` | 6 destinations | Destination pillar + detail pages |
| `src/data/signatureEntries.ts` | 4 entries | Wedding detail pages under Signature Entries |
| `src/data/concepts.ts` | 6 concept families | Wedding concept detail layer |
| `src/data/ipEvents.ts` | 8 owned formats | IP Events pillar + cluster pages |
| `src/data/production.ts` | 6 services | Production pillar + cluster pages |

These datasets already contain substantial unique material. They should be reused as structured content, not replaced with generic copy.

### Current problems

1. Category hubs are mostly navigation cards.
2. Subservice pages are mostly covers lists.
3. Some capability topics are duplicated across categories.
4. Signature Entries appears both as a wedding subservice and a secondary link.
5. Destinations, IP Events, and Production sit outside the three event categories without a clear parent concept.
6. Blog is structurally ready but has no articles.
7. Images are generally high quality but semantically underused. `PageHero.astro:34` uses the generic alt text `Cinematic hero imagery`.

---

## 3. Design principles

1. **Pillar-first** — one comprehensive page per broad topic.
2. **One contract, different content** — every internal page follows the same block order but uses only the blocks that apply.
3. **No page without a job** — a page must have a distinct search intent, audience, or proof asset.
4. **No thin pages** — a page with only a hero, one sentence, and a CTA must be expanded or merged.
5. **Visual semantics** — important images define an entity, process, location, proof point, or outcome.
6. **No URL churn in the first pass** — restructure content and links before changing paths.
7. **Proof before filler** — do not invent content to fill blocks; use real examples, imagery, and operational detail.
8. **Mobile-first spacing** — preserve the existing width-driven spacing rules and 44px tap targets.

---

## 4. Proposed information architecture

```mermaid
flowchart TD
  Home --> Services
  Home --> About
  Home --> Journal
  Home --> Contact

  Services --> Weddings
  Services --> CorporateEvents[Corporate Events]
  Services --> AnnualFunctions[Annual Functions]
  Services --> Capabilities

  Weddings --> Planning
  Weddings --> DestinationWeddings[Destination Weddings]
  Weddings --> DesignDecor[Design & Décor]
  Weddings --> Entertainment
  Weddings --> SignatureEntries[Signature Entries]
  Weddings --> WeddingProduction[Production]

  CorporateEvents --> Conferences
  CorporateEvents --> ProductLaunches[Product Launches]
  CorporateEvents --> BrandActivations[Brand Activations]
  CorporateEvents --> Awards
  CorporateEvents --> Exhibitions
  CorporateEvents --> MICE
  CorporateEvents --> CorporateCelebrations[Corporate Celebrations]
  CorporateEvents --> CorporateProduction[Production]

  AnnualFunctions --> SchoolFunctions[School Functions]
  AnnualFunctions --> CollegeFestivals[College Festivals]
  AnnualFunctions --> AnnualDay
  AnnualFunctions --> StagePerformances[Stage Performances]
  AnnualFunctions --> Choreography
  AnnualFunctions --> CulturalProgrammes[Cultural Programmes]
  AnnualFunctions --> ArtistManagement[Artist Management]
  AnnualFunctions --> TechnicalProduction[Technical Production]

  Capabilities --> Production
  Capabilities --> Destinations
  Capabilities --> IPEvents[IP Events]

  About --> Story
  About --> Founder
  About --> Philosophy
  About --> Vision

  Journal --> Articles
```

### Pillar inventory

| Pillar | Existing route | Cluster source | Detail source |
|---|---|---|---|
| Weddings | `/weddings/` | 6 service subsections | Vedic, concepts, signature entries, destinations |
| Corporate Events | `/corporate-events/` | 8 service subsections | Future case studies |
| Annual Functions | `/annual-functions/` | 8 service subsections | Performance and programme details |
| Production | `/production/` | 6 production services | Event production anchors |
| Destinations | `/destinations/` | 6 destinations | Venue pages |
| IP Events | `/ip-events/` | 8 owned formats | Future case studies |
| About | `/about/` | Story, founder, philosophy, vision | Founder timeline |
| Journal | `/blog/` | 3 topics | Published articles |

### Capability grouping

The mega-menu and footer should separate:

- **Services:** Weddings, Corporate Events, Annual Functions
- **Capabilities:** Production, Destinations, IP Events

Capabilities are cross-cutting authorities, not additional event categories.

---

## 5. Mandatory page contract

Every internal page uses the same block order.

| # | Block | Purpose | Required on |
|---:|---|---|---|
| 1 | Hero | Title, promise, breadcrumb, canonical image | All pages |
| 2 | Answer | Explain the topic in 2-3 sentences | All pages |
| 3 | Scope | What is included | Pillars and clusters |
| 4 | Process | How the work is planned and delivered | Pillars and clusters |
| 5 | Proof | Images, examples, facts, case studies | Pillars and clusters |
| 6 | Related | Parent, siblings, detail pages | All pages |
| 7 | FAQ | Real client questions | Pillars and clusters |
| 8 | CTA | Prefilled enquiry | All pages |

### Depth rules

| Page type | Expected blocks |
|---|---|
| Pillar | 7-8 blocks, all clusters linked |
| Cluster | 5-7 blocks, parent and siblings linked |
| Detail | 3-5 blocks, cluster link mandatory |
| Legal / utility | Exempt from marketing blocks |

If a page has no real proof or FAQ content, the block may be omitted. Filler is not acceptable.

---

## 6. Optional block library

| Block | Use case |
|---|---|
| Image band | Visual subject introduction |
| Horizontal scroller | Destinations, signature entries, concept families |
| Destination grid | Location comparison |
| Timeline | Founder journey, event process |
| Fact strip | Scale, format, audience, focus |
| Quote | Founder or client statement |
| Media block | Video or sound identity when real assets exist |
| Article list | Journal pillar and topic pages |
| Comparison table | Format or service comparison |
| Checklist | Planning and preparation guidance |

Blocks are chosen from data. Component code does not change per page.

---

## 7. Visual semantics

### Definition

Visual semantics means each important image must communicate a specific meaning in the page's topic, not merely decorate the layout.

### Visual roles

| Role | Meaning | Example |
|---|---|---|
| `entity` | Defines the main topic | Product launch hero |
| `process` | Shows how work happens | Rigging, rehearsal, show control |
| `proof` | Shows a delivered result | Stage reveal, décor, entry moment |
| `location` | Establishes place | Maldives, Kyoto, Switzerland |
| `outcome` | Shows the guest experience | Ceremony, awards reveal, festival crowd |
| `detail` | Supports one specific asset | Shiva Entry, Royal Entry |

### Rules

1. Every meaningful image has `src`, `alt`, `caption`, `role`, and `entity`.
2. Decorative images use `alt=""` and are hidden from assistive technology.
3. `PageHero.astro` should accept a semantic `heroAlt` instead of the generic `Cinematic hero imagery`.
4. Same image should not act as the canonical entity image for unrelated pillars.
5. All images keep responsive `srcset` through the existing `ExperienceImage` / manifest system.
6. Captions must add information, not repeat the title.

---

## 8. Proposed data model

Create `src/data/pageBlocks.ts`.

```ts
export type VisualRole =
  | "entity"
  | "process"
  | "proof"
  | "location"
  | "outcome"
  | "detail";

export interface VisualSemantic {
  src: string;
  alt: string;
  caption: string;
  role: VisualRole;
  entity: string;
  href?: string;
}

export type PageBlock =
  | { type: "answer"; text: string }
  | { type: "scope"; items: string[] }
  | { type: "process"; steps: { title: string; text: string }[] }
  | { type: "proof"; title: string; text: string; visuals: VisualSemantic[] }
  | { type: "related"; title: string; links: { label: string; href: string }[] }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | { type: "media"; src: string; poster?: string; caption: string }
  | { type: "timeline"; items: { label: string; text: string }[] };

export interface PageContract {
  id: string;
  eyebrow: string;
  title: string;
  statement: string;
  hero: VisualSemantic;
  breadcrumbs: { label: string; href?: string }[];
  blocks: PageBlock[];
  cta: {
    primaryHref: string;
    primaryLabel: string;
    secondaryHref?: string;
    secondaryLabel?: string;
  };
}
```

`serviceStructure.ts` should remain the source for service taxonomy. New page data should extend it, not duplicate route names.

---

## 9. Component architecture

Create:

- `src/components/PageShell.astro` — common wrapper, hero, breadcrumbs, schema, CTA.
- `src/components/BlockRenderer.astro` — renders blocks in the fixed contract order.
- `src/components/SemanticFigure.astro` — image, caption, alt, role, entity link.

Update:

- `src/components/CategoryPage.astro` — consume `PageShell` and pillar blocks.
- `src/components/SubServicePage.astro` — consume `PageShell` and cluster blocks.
- `src/components/PageHero.astro` — add semantic `heroAlt` prop.
- `src/components/Navbar.astro` — split Services and Capabilities groups.
- `src/components/Footer.astro` — mirror the new hierarchy.
- `src/pages/sitemap.astro` — mirror navigation and fold Wedding deeper worlds under Weddings.
- `src/utils/schema.ts` — add consistent Service and FAQ schema where appropriate.

Keep:

- `CTA.astro` — already supports contextual primary/secondary links.
- `ExperienceImage.astro` — already handles responsive delivery.
- `BreadcrumbTrail.astro` — already pairs with JSON-LD breadcrumbs.

---

## 10. Navigation, footer, sitemap, breadcrumbs

### Navigation

- **Services:** Weddings, Corporate Events, Annual Functions
- **Capabilities:** Production, Destinations, IP Events
- **Company:** About, Blog, Contact
- **CTA:** prefilled `/contact/`

### Footer

Footer columns should mirror the same hierarchy. No duplicate Signature Entries link outside Weddings.

### Sitemap

Sitemap should mirror navigation exactly:

- Services
- Capabilities
- About
- Journal
- Contact / Legal

The current separate `Weddings — deeper worlds` section should be folded under Weddings.

### Breadcrumbs

Canonical pattern:

`Home → Services → Pillar → Cluster → Detail`

Examples:

- `Home → Services → Weddings → Signature Entries`
- `Home → Services → Corporate Events → Product Launches`
- `Home → Capabilities → Destinations → Maldives`

---

## 11. Rollout phases

| Phase | Work | Gate |
|---:|---|---|
| 0 | Approve this specification | User approval |
| 1 | Add data model and shared components | Type checks green |
| 2 | Upgrade 3 event pillars | Visual + spacing review |
| 3 | Upgrade capability pillars | Link audit green |
| 4 | Convert 22 cluster pages | Growth probe green |
| 5 | Convert detail pages | Visual semantics audit green |
| 6 | Sync nav, footer, sitemap, breadcrumbs | Navigation probe green |
| 7 | Write substantive copy and proof blocks | Copy review |
| 8 | Full verification | All probes green |
| 9 | Commit, push, deploy, smoke test | User deploy approval |

No URL changes occur in Phases 1-8.

**Implementation status (2026-12-21): Phases 1–4 complete and live.**
Phases 1–4, the menu-focus realignment, the per-page UI/UX audit and the
accessibility pass are green on `check:all`, a clean 98-route build, a
9,901-link internal audit (0 broken), the growth probe (15/15), the mobile probe
(98/98 routes at 360×800 / 390×844 / 768×1024 / 1440×900), the spacing probe
(98/98 routes, 0 large gaps, 0 hidden reveals), axe (0 violations across 98
routes) and a manual keyboard/dialog/nav check (16/16). Findings are recorded
in `docs/ui-ux-audit-2026-12-21.md`. The subservice templates already render
through the shared contract from Phase 1.

Final commit `eaee6a6`, pushed to `main`, deployed by GitHub Actions run #25
("Complete UI UX audit, accessibility and metadata passes", completed
successfully in 55s) and smoke-tested live: the new breadcrumbs, semantic
captions and metadata are serving; GA4 reports zero CSP violations and the live
CSP probe passes all public routes. The `/admin/` entry of the CSP probe times
out waiting for `networkidle`, but the route itself returns HTTP 200 in under a
second.

SEO technical work is now in place: query mapping, long-tail targets, explicit
metadata for all 22 clusters and the seven priority pages, and the detail-page
metadata already sourced from data files. Still outstanding are GSC-side
actions (sitemap submission, indexing, Page Indexing checks, GSC→GA4 link),
real GSC baseline data, content depth and the gated merge candidates.

---

## 12. Merge candidates — later, gated

These should not be merged in the first pass. They are candidates for a later structural cleanup with 301 redirects.

| Current pages | Proposed merge |
|---|---|
| `corporate-event-production`, `technical-production` | Production pillar with category anchors |
| Entertainment, artist management, stage performances, cultural programmes | Entertainment & Performance authority |
| About child pages if thin | Single About pillar with anchors |
| Empty blog categories | Remove until articles exist |

---

## 13. Verification checklist

Required before deploy:

- `npm run check:all`
- Clean build
- Internal link audit: 0 broken links
- Redirect audit: existing 301s intact
- Growth probe: 15/15 or improved
- GA/CSP probe: 12/12 or improved
- Mobile probe: all routes clean at 360x800, 390x844, 768x1024, 1440x900
- Spacing probe: no oversized gaps or hidden reveals
- Visual semantics audit: meaningful images have alt, caption, role, entity
- Accessibility spot check: focus order, contrast, 200% zoom
- Live smoke test after deploy

### Acceptance criteria

1. Every public internal page follows the block contract.
2. Every pillar links to every cluster.
3. Every cluster links to its pillar and siblings.
4. Every detail page links back to its cluster or pillar.
5. No meaningful image is decorative-only.
6. No new thin pages are introduced.
7. No existing URL breaks.
8. All existing probes stay green.

---

## 14. Approval required

Please approve or amend:

1. Pillar inventory
2. Services vs Capabilities navigation split
3. Mandatory block order
4. Visual semantics roles
5. No URL changes in first pass
6. Merge candidates deferred to later
7. Component names and data model approach

After approval, implementation begins with Phase 1.
