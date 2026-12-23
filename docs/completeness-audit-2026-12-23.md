# Completeness audit & per-page treatment plan — 2026-12-23

**Scope:** all 98 built routes.
**Method:** direct read of every page template, its data sources, the shared
components (`PageShell`, `BlockRenderer`, `PageHero`, `SubServicePage`),
`docs/copy-signoff-sheet.md`, `DOCS_GAP_ANALYSIS.md`, `public/images/README.md`,
`public/images/CREDITS.md`, and the 2026-12-21 DOM audit appendix.
**Principle:** every page is diagnosed on its own terms. There is no global
cleanup rule and no blanket "strip decoration" pass.

---

## 1. Root cause (why the site feels incomplete)

The site is technically complete and deployed, but three facts — all documented
in the repo — explain the "less and cheap" impression:

1. **Copy was drafted from a brief, not from delivered events.**
   `docs/copy-signoff-sheet.md:3,62`: "All text below was drafted from the
   restructuring brief" / "written from the brief, not supplied by the client."
2. **Imagery is illustrative, not documentary.**
   `public/images/README.md:3-4`: "All imagery on this site is AI-generated…
   nothing here is a photograph of a real event, venue, couple or person."
   30 venue pages reuse their country's hero image.
3. **Undeveloped outlines shipped as live pages.**
   `src/data/serviceStructure.ts:10,22`: `line` is "not final copy:
   section-wise content development is Step 05"; `covers` is a "Structural
   outline; wording is developed in Step 05." Step 05 never ran.

**Important correction:** the Vedic PURE section, mandala, smoke, six ritual
entities and four Satvik dining styles were **specified in the client's own
Google Docs brief and approved** (`DOCS_GAP_ANALYSIS.md:26-48`,
`docs/copy-signoff-sheet.md`). They are intended art direction, not an agent
invention to delete. The gap on Vedic is real proof and developed copy, not the
PURE design.

### What is genuinely strong — do not break
- Founder timeline (`src/data/founder.ts`): 10 real, source-backed milestones.
- Signature Entries sequence/sound/audience/customization data: the richest
  detail content on the site.
- Technical foundation: 98 routes, breadcrumbs, back-links, nav current state,
  metadata on all 22 clusters + 7 priority pages, accessibility, responsive and
  spacing gates all green.

---

## 2. Treatment key

| Code | Meaning | Needs from you |
|---|---|---|
| **KEEP** | Genuinely complete or intentionally styled; no change | — |
| **CLEAN** | Fix a specific page-level defect (duplicate CTA, stuffing, hidden caption) | No |
| **DEEPEN** | Replace brief-derived outlines with real process, proof, FAQ | Source material |
| **CONSOLIDATE** | Merge into a stronger page + 301 redirect | Approval + 301 map |
| **BUILD** | New content / article where none exists | Source material |

Text-char counts are from the 2026-12-21 DOM audit appendix.

---

## 3. Per-page audit — all 98 routes

### 3.1 Home & utility (7 routes)

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/` | 3798 | Strongest page on the site; multi-section, clear IA. All imagery is illustrative and there is no real delivered-event proof. | Keep structure; add one real featured-event proof block when source material arrives; replace hero with real photography if supplied. | DEEPEN |
| `/contact/` | 1468 | Fully functional form, 43/43 mobile checks. No defect. | Keep. | KEEP |
| `/sitemap/` | 2061 | Mirrors navigation. No defect. | Keep; update only if URLs change in consolidation. | KEEP |
| `/privacy/` | 1416 | Legal page. No defect. | Keep. | KEEP |
| `/terms/` | 1631 | Legal page. No defect. | Keep. | KEEP |
| `/about/` (admin view) | 68 | Admin route, intentionally minimal. | Keep. | KEEP |
| `/404.html` | 144 | Error page, intentionally minimal. | Keep. | KEEP |

### 3.2 About (5 routes)

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/about/` | 4176 | Rich hub: founder timeline in 4 acts, production note, index. Story portrait uses `/images/ip/concerts-hero.jpg` (illustrative). | Keep content; replace the story portrait with a real stage photograph when supplied. | KEEP + DEEPEN |
| `/about/founder/` | 2243 | Real 10-milestone chronology and genuine credits (Amitabh Bachchan, Dance India Dance, Star Guild, Remo D'Souza). Founder hero is a real client-supplied photograph. | Keep — this is the most credible page on the site. | KEEP |
| `/about/story/` | 975 | Compresses the real timeline into one paragraph; mixes Hindi and English; archival image is AI-generated. | Keep as narrative summary; swap archival image for a real photograph when supplied. | CLEAN + DEEPEN |
| `/about/philosophy/` | 664 | Manifesto by design (four italic principles + Satvik belief). Thin on purpose, not a defect. | Keep as-is. | KEEP |
| `/about/vision/` | 762 | Manifesto by design (evolution chips + two paragraphs). Thin on purpose, not a defect. | Keep as-is. | KEEP |

### 3.3 Three event pillars & 20 service clusters (23 routes)

The three pillars use `PageShell` with `studioProofFacts` (500+ events, 1000+
performances, 13+ years). The 20 clusters use `buildSubServiceContract`: hero +
one 4-bullet `scope` + related links + CTA. Each cluster's diagnosis is tied to
its own `covers` outline from `docs/copy-signoff-sheet.md`.

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/weddings/` | 2259 | Pillar with clusters, process, proof facts, 4 wedding-world cards. No named real wedding. | Keep; add one real wedding case when supplied. | DEEPEN |
| `/corporate-events/` | 2060 | Pillar with clusters, process, proof facts. No named real corporate event. | Keep; add one real corporate case when supplied. | DEEPEN |
| `/annual-functions/` | 2144 | Pillar with clusters, process, proof facts. No named real annual function. | Keep; add one real institutional case when supplied. | DEEPEN |
| `/weddings/planning-management/` | 971 | 4-bullet outline (budgeting, vendors, timeline, supervision); no process or FAQ. | Develop Step 05: real planning sequence, deliverables, 2–3 FAQ answers. | DEEPEN |
| `/weddings/decor-design/` | 948 | 4-bullet outline (concept, mandap, florals, guest journey). | Develop Step 05: real design process, material/scope detail, FAQ. | DEEPEN |
| `/weddings/entertainment/` | 938 | 4-bullet outline (live music, artist mgmt, direction, guest experience). | Develop Step 05: real artist/direction workflow, FAQ. | DEEPEN |
| `/weddings/production-execution/` | 960 | 4-bullet outline (stage, sound/light, rehearsals, event-day control). | Develop Step 05: real show-control process, FAQ. | DEEPEN |
| `/corporate-events/conferences-meetings/` | 1216 | 4-bullet outline + explicit `seoTitle`/`seoDescription`. | Develop Step 05: agenda/AV/delegate process, FAQ. | DEEPEN |
| `/corporate-events/product-launches/` | 1518 | 4-bullet outline, longest cluster. Has long-tail metadata. | Develop Step 05: reveal choreography and technical detail, FAQ. | DEEPEN |
| `/corporate-events/corporate-celebrations/` | 1206 | 4-bullet outline (theme, entertainment, venue, execution). | Develop Step 05: format/venue process, FAQ. | DEEPEN |
| `/corporate-events/award-ceremonies/` | 1204 | 4-bullet outline (scripting, stage, reveal, guest mgmt). | Develop Step 05: ceremony scripting and reveal detail, FAQ. | DEEPEN |
| `/corporate-events/brand-activations/` | 1208 | 4-bullet outline (experience, installations, staff, measurement). | Develop Step 05: installation and measurement detail, FAQ. | DEEPEN |
| `/corporate-events/exhibitions/` | 1198 | 4-bullet outline (booth, flow, graphics, operations). | Develop Step 05: booth architecture and build detail, FAQ. | DEEPEN |
| `/corporate-events/mice-experiences/` | 1231 | 4-bullet outline (travel, delegate journeys, programme, control). | Develop Step 05: delegate journey logistics, FAQ. | DEEPEN |
| `/corporate-events/corporate-event-production/` | 1223 | 4-bullet outline (stage, sound/light, video, show calling). **Overlaps** `/production/` and `/annual-functions/technical-production/`. | Develop Step 05 OR consolidate with production authority (see §5). | DEEPEN / CONSOLIDATE |
| `/annual-functions/school-annual-functions/` | 1267 | 4-bullet outline (programme, rehearsals, costume, execution). | Develop Step 05: school-specific rehearsal/child-safety process, FAQ. | DEEPEN |
| `/annual-functions/college-festivals/` | 1298 | 4-bullet outline (format, stages, artists, crowd). | Develop Step 05: multi-stage and crowd-flow process, FAQ. | DEEPEN |
| `/annual-functions/annual-day/` | 1266 | 4-bullet outline (script/awards, stage, performances, control). | Develop Step 05: ceremony flow, FAQ. | DEEPEN |
| `/annual-functions/stage-performances/` | 1260 | 4-bullet outline (blocking, choreography, lighting, cues). | Develop Step 05: direction/cue process, FAQ. | DEEPEN |
| `/annual-functions/choreography-dance/` | 1299 | 4-bullet outline (choreography, rehearsal, costume, direction). | Develop Step 05: rehearsal discipline detail, FAQ. | DEEPEN |
| `/annual-functions/cultural-programmes/` | 1267 | 4-bullet outline (curation, troupes, narrative, flow). | Develop Step 05: curation process, FAQ. | DEEPEN |
| `/annual-functions/entertainment-artist-management/` | 1304 | 4-bullet outline (booking, contracts, riders, coordination). **Overlaps** `/weddings/entertainment/`. | Develop Step 05 OR consolidate with entertainment authority (see §5). | DEEPEN / CONSOLIDATE |
| `/annual-functions/technical-production/` | 1296 | 4-bullet outline (rigging, sound/light, video, control). **Overlaps** `/corporate-events/corporate-event-production/`. | Develop Step 05 OR consolidate with production authority (see §5). | DEEPEN / CONSOLIDATE |

### 3.4 Wedding world & experience pages (8 routes)

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/weddings/vedic/` | 2713 | **Client-approved art direction** (PURE, mandala, ritual glossary, Satvik dining). Genuine defects only: two CTAs (`vedic.astro:147` and `:176`), keyword-stuffed alt on an `aria-hidden` decorative background (`:48`), duplicated `.pure` CSS rule (`:180`/`:188`), hidden `sr-only` dining captions. No real Vedic wedding proof. | Fix the four specific defects; keep the PURE design; add a real Vedic wedding case and visible captions when real photos arrive. | CLEAN + DEEPEN |
| `/weddings/destination/` | 2092 | Scroller of 6 worlds + "One country. Seven worlds." category list. Clear IA, no real destination wedding case. | Keep; add real destination-wedding proof when supplied. | DEEPEN |
| `/weddings/concepts/` | 2333 | ~30 concept names + one-line "literal translations" (`concepts.ts:6` admits this). Glossary by design, but no execution detail or imagery. | Keep the concept system; add 2–3 real concept executions with photography. | DEEPEN |
| `/weddings/experiences/` | 828 | Signature Entries carousel + dialog with 4 entries; peer links and CTA. Thin visible text because content lives in the interactive cards. | Keep — interaction carries the content. Verify dialog assets/perf on real device. | KEEP |
| `/weddings/experiences/shiva-entry/` | 1970 | Strongest detail template: 6-step sequence, sound identity, target audience, customization. Real video/audio URLs ship but files absent by design. | Keep; drop real footage/photos when available. | KEEP + DEEPEN |
| `/weddings/experiences/royal-entry/` | 1954 | Same strong structure, own sequence/sound/audience data. | Keep; drop real footage/photos when available. | KEEP + DEEPEN |
| `/weddings/experiences/floral-entry/` | 2105 | Same strong structure, own sequence/sound/audience data. | Keep; drop real footage/photos when available. | KEEP + DEEPEN |
| `/weddings/experiences/celestial-entry/` | 2060 | Same strong structure, own sequence/sound/audience data. | Keep; drop real footage/photos when available. | KEEP + DEEPEN |

### 3.5 Capability pillars (4 routes)

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/production/` | 1773 | PageShell: answer, capability grid, execution network chain, closing note, peers. Positioning as facilitation is correct. Network is a label list, not real credits. | Keep; add real production credits/projects when supplied. | DEEPEN |
| `/destinations/` | 1318 | PageShell: 6 world cards, interpretation, peers. World imagery is mixed real/AI. | Keep; add real destination case when supplied. | DEEPEN |
| `/ip-events/` | 3823 | Richest pillar: portfolio of 8 owned formats, why-grid, peers. Format descriptions are brief-derived pitches. | Keep; add any real staged edition as proof. | DEEPEN |
| `/blog/` | 1076 | Publishing shell: "The first articles are drafted in the content stage." 0 articles. | Build 3 articles (one per track: Field Notes, Behind the Floor, Points of View) + article template + `articleList` wiring once real topics are approved. | BUILD |

### 3.6 Production detail pages (6 routes)

All six share one template: hero + one statement paragraph + `capabilities`
array (single words) + `note` + related links + CTA. `production.ts:4` is marked
`[POSITIONING PER SOURCE]`. Each needs real facilitation detail, not a global
rewrite.

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/production/feature-films/` | 798 | Longest of the six; 4 capabilities (location, crew, equipment, schedule) + 6 sections. | Develop real feature-film facilitation scope and one real project. | DEEPEN |
| `/production/documentaries/` | 612 | Capabilities are adjectives ("Adaptability", "Coordination", "Real environments"). | Replace adjective list with real documentary logistics detail. | DEEPEN |
| `/production/digital-content/` | 593 | Capabilities are single words ("Volume", "Consistency", "Efficiency"). | Replace with real content-pipeline process. | DEEPEN |
| `/production/branded-content/` | 566 | Two-word capabilities ("Brand alignment", "Quality control"). | Replace with real branded-content facilitation scope. | DEEPEN |
| `/production/ad-shoots/` | 555 | One-word capabilities ("Speed", "Precision", "Deadline discipline"). | Replace with real one-day shoot coordination detail. | DEEPEN |
| `/production/short-films/` | 543 | Shortest; two capabilities ("Fast production cycles", "Workflow optimization"). | Replace with real short-film turnaround process. | DEEPEN |

### 3.7 IP Events detail pages (8 routes)

All eight share one template: hero + one description sentence + four label/value
meta fields (Focus, Format, Audience, Scale) + related links + CTA. Each is a
format pitch with no proof of a staged edition.

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/ip-events/exhibitions/` | 635 | Format pitch + 4 tags; no staged-edition evidence. | Add real exhibition proof or partner format detail. | DEEPEN |
| `/ip-events/concerts/` | 606 | Format pitch + 4 tags. | Add real concert production proof. | DEEPEN |
| `/ip-events/political/` | 606 | Format pitch + 4 tags. | Add real format detail or confirm whether this category is still offered. | DEEPEN |
| `/ip-events/devotional/` | 594 | Format pitch + 4 tags. | Add real format detail. | DEEPEN |
| `/ip-events/sports/` | 594 | Format pitch + 4 tags. | Add real league/tournament proof. | DEEPEN |
| `/ip-events/awards/` | 582 | Format pitch + 4 tags; overlaps `/corporate-events/award-ceremonies/`. | Add real awards proof or clarify owned-IP vs service distinction. | DEEPEN |
| `/ip-events/products/` | 580 | "Best Products of India" pitch + 4 tags; no edition held. | Add real edition proof or mark as proposed format honestly. | DEEPEN |
| `/ip-events/fashion/` | 559 | Shortest; format pitch + 4 tags. | Add real runway/show proof. | DEEPEN |

### 3.8 Destination country pages (7 routes)

| Route | Chars | Diagnosis | Treatment | Code |
|---|---:|---|---|---|
| `/destinations/maldives/` | 1604 | Richest country page: landscape, cultural/luxury context, interpretation, concept list, venue links. Hero is a real client photo. | Keep; add one real Maldives wedding case. | DEEPEN |
| `/destinations/kyoto/` | 1468 | Same structure; real client hero photo. | Keep; add real case. | DEEPEN |
| `/destinations/switzerland/` | 1453 | Same structure; real client hero photo. | Keep; add real case. | DEEPEN |
| `/destinations/cruises/` | 1411 | Same structure; real client hero photo. | Keep; add real case. | DEEPEN |
| `/destinations/italy/` | 1355 | Same structure; real client hero photo. | Keep; add real case. | DEEPEN |
| `/destinations/bali/` | 1333 | Same structure; real client hero photo. | Keep; add real case. | DEEPEN |
| `/destinations/india/` | 940 | 7-world category cards; `categoryHref = {}` so all destination names are plain `<span>`s, not links. Honest but a dead-end page. | Keep the 7-world architecture; link each world to a real page if those pages are built, or add real India destination cases. | DEEPEN |

### 3.9 Venue experience pages (30 routes)

All 30 are generated from `src/data/venues.ts` (842 lines) with the same 6-section
template: concept + meaning, whyVenue, interpretation, ritualDirection,
experienceDesign, signatureMoments, bestFor, related venues. Each has a distinct
Vedic concept, so each is diagnosed with its own concept and its own decision.
Common issues: country hero reused (no venue-specific photography), prose
derived from supplied concept meanings (`venues.ts:4`), and template repetition
across 30 URLs. **This is the largest single concentration of thin, duplicated
content on the site and the primary consolidation candidate.**

| Route | Concept | Diagnosis | Treatment | Code |
|---|---|---|---|---|
| `/destinations/maldives/soneva-fushi/` | Prakriti Vivaah | Detailed venue prose, AI/generic imagery, shares Maldives hero. | Keep as anchor OR consolidate into `/destinations/maldives/` with real venue photo. | CONSOLIDATE / DEEPEN |
| `/destinations/maldives/reethi-rah/` | Rajsi Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/maldives/taj-exotica/` | Parampara Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/maldives/conrad-rangali/` | Nakshatra Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/maldives/joali/` | Adhyatmik Aesthetics Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/switzerland/zermatt/` | Agni-Him Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/switzerland/interlaken/` | Panch Tatva Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/switzerland/lauterbrunnen/` | Shanti Vivaah | Same template; also used in Bali (`nusa-dua`), so concept is duplicated. | Consolidate or give a distinct, real concept. | CONSOLIDATE |
| `/destinations/switzerland/glacier-express/` | Jeevan Yatra Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/switzerland/st-moritz/` | Shwet Rajsi Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/kyoto/fushimi-inari/` | Marg Darshan Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/kyoto/arashiyama/` | Maun Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/kyoto/kinkaku-ji/` | Chintan Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/kyoto/gion/` | Parampara Sangam Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/kyoto/philosopher-s-path/` | Sakshi Vivaah | Same template; concept also used by Bali `uluwatu` ("Anant Sakshi"). | Consolidate or differentiate. | CONSOLIDATE |
| `/destinations/italy/lake-como/` | Vansh Parampara Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/italy/tuscany/` | Sahaj Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/italy/amalfi-coast/` | Samudra Sakshi Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/italy/rome/` | Sanatan Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/italy/venice/` | Swapna Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/bali/uluwatu/` | Anant Sakshi Vivaah | Same template; near-duplicate of Kyoto `philosopher-s-path` concept. | Consolidate or differentiate. | CONSOLIDATE |
| `/destinations/bali/ubud/` | Vanam Vivaah | Same template; near-duplicate of concept families' "Van Vivaah". | Consolidate or differentiate. | CONSOLIDATE |
| `/destinations/bali/besakih/` | Shuddh Sanskar Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/bali/nusa-dua/` | Shanti Vivaah | Same template; **duplicate** of Switzerland `lauterbrunnen`. | Consolidate or give a distinct, real concept. | CONSOLIDATE |
| `/destinations/bali/seminyak/` | Utsav Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/cruises/anchor-cruise/` | Vivaah Yatra | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/cruises/royal-caribbean/` | Vishwa Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/cruises/norwegian/` | Mukt Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |
| `/destinations/cruises/celebrity/` | Chaitanya Vivaah | Same template; concept also in `/weddings/concepts/`. | Consolidate or differentiate. | CONSOLIDATE |
| `/destinations/cruises/silversea/` | Anveshan Vivaah | Same template, distinct concept. | Same decision per venue. | CONSOLIDATE / DEEPEN |

---

## 4. Cross-cutting defects (specific fixes, not a global rule)

These are individual defects on specific pages, listed separately so nobody
applies them as a blanket rule:

1. **Duplicate CTA on `/weddings/vedic/`** — inline "Begin a Conversation"
   (`vedic.astro:147`) plus full `<CTA />` (`:176`). Remove the inline link.
2. **Keyword-stuffed alt on an `aria-hidden` decorative image** on
   `/weddings/vedic/` (`:48`) and the homepage hero (`index.astro:29`). Blank
   the alt on decorative `aria-hidden` background images; keep descriptive alt on
   meaningful images.
3. **Hidden `sr-only` captions** used to satisfy the caption audit on meaningful
   dining/figure images (`vedic.astro:114`, `[slug].astro:36`, `about/story.astro:29`,
   `BlockRenderer.astro`). Make captions visible where they add real information;
   keep `sr-only` only where the caption is genuinely redundant.
4. **Duplicated `.pure` CSS rule** (`vedic.astro:180` and `:188`). Merge.
5. **Concept duplication across venue pages** (`Shanti Vivaah` in Switzerland
   and Bali; near-duplicate Sakshi/Anant Sakshi; `Chaitanya Vivaah` in cruises
   and concepts). Resolve per venue during consolidation.

---

## 5. Overlap / consolidation shortlist (approval + 301 required)

These are the gated merge candidates from `docs/ui-ux-structure-design-spec.md`
§12, refined by this audit. **No URL changes without your sign-off and a 301 map.**

| Group | Current pages | Proposed |
|---|---|---|
| Production authority | `corporate-event-production`, `technical-production`, `/production/*` | One production authority with category anchors |
| Entertainment authority | `weddings/entertainment`, `annual-functions/entertainment-artist-management` | One entertainment & artist-management authority |
| Awards | `corporate-events/award-ceremonies`, `ip-events/awards` | Clarify owned-IP vs service, or merge |
| Destinations | 30 venue pages + 6 country pages | Reduce to strong country pillars + only venues with real, distinct proof; 301 the rest |
| Empty blog categories | `/blog/` shell | Keep until 3 real articles exist |

---

## 6. Phased execution plan

**Phase A — Source material (blocking, from you)**
Real delivered events (3–5), real event photography with usage rights, real
client FAQ, real testimonials with permission, confirmation of founder numbers
(500+/1000+/13+/₹20+ Crore). Without this, no copy phase can be honest.

**Phase B — Per-page defect cleanups (no material needed, no URL change)**
Apply §4's five specific fixes: Vedic duplicate CTA, decorative alt, duplicated
CSS, redundant hidden captions. Run full verification. Each fix is local to its
page.

**Phase C — Consolidation decision (your approval + 301 map)**
Decide §5 group by group which URLs stay, which merge, and where each 301 points.
Implement redirects, update internal links, sitemap, `breadcrumbMap.ts`, metadata.

**Phase D — Step 05 content development (source material + per-page)**
Work family by family, each page on its terms:
- 20 service clusters: real process, scope, FAQ from approved source.
- 6 production + 8 IP details: replace single-word/tag lists with concrete detail.
- 7 destination pillars + surviving venues: real cases, real venue photos.
- Vedic / concepts / signature entries: add real proof, keep approved design.
- About: keep manifesto pages; swap in real photography.

**Phase E — Blog (source material)**
Publish 3 real articles + article template + `articleList` wiring.

**Phase F — Imagery credibility (source material)**
Replace AI-generated illustrative images on high-traffic pages with real event
photography as it arrives; add visible, honest captions; update `CREDITS.md`.

**Phase G — Metadata, structured data, GSC (last)**
Re-cut `docs/seo-keyword-map.md` against final URLs, add FAQ/Article schema where
real content exists, then submit sitemap and measure after 7–14 days. GSC stays
last so thin pages are never indexed before consolidation.

**Phase H — Verify & deploy**
`check:all`, clean build, 0 broken internal links, all viewport/spacing/device/
a11y probes, live smoke test.

---

## 7. Decisions needed from you

1. **Phase A material** — can you supply real events, photos, FAQ and
   testimonials, or should we proceed with cleanups and structure only?
2. **§5 consolidation** — approve, reject or amend each merge group, especially
   the 30 venue pages.
3. **Vedic** — confirm the PURE art direction stays (recommended; it was in your
   brief) while we fix only the four specific defects.

## 8. Verification gates (unchanged from prior plans)

- `npm run check:all` — 0 errors / 0 warnings
- Clean 98-route (or post-consolidation) build
- Internal link audit — 0 broken; 301 map verified
- growth 15/15, spacing 98/98, axe 0 violations
- Mobile probe clean at 320×640, 640×450, 360×800, 390×844, 768×1024, 1440×900
- Live smoke test after deploy
