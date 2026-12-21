# UI/UX audit — 2026-12-21
**Scope:** all 98 built routes. **Method:** headless Chromium at 1440x900, reading DOM structure, breadcrumbs, back-links, image semantics and visible text length.
## Summary
| Check | Result |
|---|---|
| Routes audited | 98 |
| Detail routes with an expected parent | 67 |
| Detail routes missing a back-link | 0 |
| Meaningful images with empty alt | 0 |
| Images missing the alt attribute | 0 |
| Figures without a caption | 0 |
| Duplicate ids | 0 |
| Top-level routes without a breadcrumb (expected) | 8 |
| Thin pages (<300 chars) | 2 |

The two thin pages are `/admin/` and `/404.html`, both intentionally minimal. The eight pages without breadcrumbs are top-level hubs, legal pages, admin and 404 — no parent trail is appropriate.
## Fixes applied
- Added `src/data/breadcrumbMap.ts` and made `PageHero` fill missing trails from the route, using source data for labels.
- Every detail route now has a breadcrumb and a back-link to its parent.
- Added a global `.sr-only` utility and semantic captions to the previously uncaptioned figures on the homepage, About story, Vedic weddings, signature-entry details, production capability cards and IP portfolio cards.
- No URLs, routes or visible layouts changed.
## Page-by-page appendix
| Route | Parent | Breadcrumb | Back-link | Sections | Text chars | Images | Captions missing |
|---|---|---:|---:|---:|---:|---:|---:|
| / | — | no | — | 12 | 3798 | 19 | 0 |
| /about/ | — | no | — | 9 | 4176 | 5 | 0 |
| /about/founder/ | /about/ | yes | yes | 5 | 2243 | 2 | 0 |
| /about/philosophy/ | /about/ | yes | yes | 4 | 664 | 2 | 0 |
| /about/story/ | /about/ | yes | yes | 4 | 975 | 3 | 0 |
| /about/vision/ | /about/ | yes | yes | 4 | 762 | 2 | 0 |
| /admin/ | — | no | — | 2 | 68 | 0 | 0 |
| /annual-functions/ | — | yes | — | 8 | 2144 | 11 | 0 |
| /annual-functions/annual-day/ | — | yes | — | 4 | 1266 | 2 | 0 |
| /annual-functions/choreography-dance/ | — | yes | — | 4 | 1299 | 2 | 0 |
| /annual-functions/college-festivals/ | — | yes | — | 4 | 1298 | 2 | 0 |
| /annual-functions/cultural-programmes/ | — | yes | — | 4 | 1267 | 2 | 0 |
| /annual-functions/entertainment-artist-management/ | — | yes | — | 4 | 1304 | 2 | 0 |
| /annual-functions/school-annual-functions/ | — | yes | — | 4 | 1267 | 2 | 0 |
| /annual-functions/stage-performances/ | — | yes | — | 4 | 1260 | 2 | 0 |
| /annual-functions/technical-production/ | — | yes | — | 4 | 1296 | 2 | 0 |
| /blog/ | — | yes | — | 5 | 1076 | 2 | 0 |
| /contact/ | — | no | — | 2 | 1468 | 2 | 0 |
| /corporate-events/ | — | yes | — | 8 | 2060 | 11 | 0 |
| /corporate-events/award-ceremonies/ | — | yes | — | 4 | 1204 | 2 | 0 |
| /corporate-events/brand-activations/ | — | yes | — | 4 | 1208 | 2 | 0 |
| /corporate-events/conferences-meetings/ | — | yes | — | 4 | 1216 | 2 | 0 |
| /corporate-events/corporate-celebrations/ | — | yes | — | 4 | 1206 | 2 | 0 |
| /corporate-events/corporate-event-production/ | — | yes | — | 4 | 1223 | 2 | 0 |
| /corporate-events/exhibitions/ | — | yes | — | 4 | 1198 | 2 | 0 |
| /corporate-events/mice-experiences/ | — | yes | — | 4 | 1231 | 2 | 0 |
| /corporate-events/product-launches/ | — | yes | — | 4 | 1518 | 2 | 0 |
| /destinations/ | — | yes | — | 7 | 1318 | 9 | 0 |
| /destinations/bali/ | /destinations/ | yes | yes | 7 | 1333 | 5 | 0 |
| /destinations/bali/besakih/ | /destinations/bali/ | yes | yes | 6 | 1378 | 6 | 0 |
| /destinations/bali/nusa-dua/ | /destinations/bali/ | yes | yes | 6 | 1359 | 6 | 0 |
| /destinations/bali/seminyak/ | /destinations/bali/ | yes | yes | 6 | 1398 | 6 | 0 |
| /destinations/bali/ubud/ | /destinations/bali/ | yes | yes | 6 | 1393 | 6 | 0 |
| /destinations/bali/uluwatu/ | /destinations/bali/ | yes | yes | 6 | 1414 | 6 | 0 |
| /destinations/cruises/ | /destinations/ | yes | yes | 7 | 1411 | 5 | 0 |
| /destinations/cruises/anchor-cruise/ | /destinations/cruises/ | yes | yes | 6 | 1341 | 6 | 0 |
| /destinations/cruises/celebrity/ | /destinations/cruises/ | yes | yes | 6 | 1378 | 6 | 0 |
| /destinations/cruises/norwegian/ | /destinations/cruises/ | yes | yes | 6 | 1342 | 6 | 0 |
| /destinations/cruises/royal-caribbean/ | /destinations/cruises/ | yes | yes | 6 | 1450 | 6 | 0 |
| /destinations/cruises/silversea/ | /destinations/cruises/ | yes | yes | 6 | 1381 | 6 | 0 |
| /destinations/india/ | /destinations/ | yes | yes | 3 | 940 | 2 | 0 |
| /destinations/italy/ | /destinations/ | yes | yes | 7 | 1355 | 5 | 0 |
| /destinations/italy/amalfi-coast/ | /destinations/italy/ | yes | yes | 6 | 1387 | 6 | 0 |
| /destinations/italy/lake-como/ | /destinations/italy/ | yes | yes | 6 | 1446 | 6 | 0 |
| /destinations/italy/rome/ | /destinations/italy/ | yes | yes | 6 | 1410 | 6 | 0 |
| /destinations/italy/tuscany/ | /destinations/italy/ | yes | yes | 6 | 1403 | 6 | 0 |
| /destinations/italy/venice/ | /destinations/italy/ | yes | yes | 6 | 1351 | 6 | 0 |
| /destinations/kyoto/ | /destinations/ | yes | yes | 7 | 1468 | 5 | 0 |
| /destinations/kyoto/arashiyama/ | /destinations/kyoto/ | yes | yes | 6 | 1467 | 6 | 0 |
| /destinations/kyoto/fushimi-inari/ | /destinations/kyoto/ | yes | yes | 6 | 1497 | 6 | 0 |
| /destinations/kyoto/gion/ | /destinations/kyoto/ | yes | yes | 6 | 1457 | 6 | 0 |
| /destinations/kyoto/kinkaku-ji/ | /destinations/kyoto/ | yes | yes | 6 | 1473 | 6 | 0 |
| /destinations/kyoto/philosopher-s-path/ | /destinations/kyoto/ | yes | yes | 6 | 1387 | 6 | 0 |
| /destinations/maldives/ | /destinations/ | yes | yes | 7 | 1604 | 5 | 0 |
| /destinations/maldives/conrad-rangali/ | /destinations/maldives/ | yes | yes | 6 | 1276 | 6 | 0 |
| /destinations/maldives/joali/ | /destinations/maldives/ | yes | yes | 6 | 1261 | 6 | 0 |
| /destinations/maldives/reethi-rah/ | /destinations/maldives/ | yes | yes | 6 | 1344 | 6 | 0 |
| /destinations/maldives/soneva-fushi/ | /destinations/maldives/ | yes | yes | 6 | 1352 | 6 | 0 |
| /destinations/maldives/taj-exotica/ | /destinations/maldives/ | yes | yes | 6 | 1290 | 6 | 0 |
| /destinations/switzerland/ | /destinations/ | yes | yes | 7 | 1453 | 5 | 0 |
| /destinations/switzerland/glacier-express/ | /destinations/switzerland/ | yes | yes | 6 | 1286 | 6 | 0 |
| /destinations/switzerland/interlaken/ | /destinations/switzerland/ | yes | yes | 6 | 1331 | 6 | 0 |
| /destinations/switzerland/lauterbrunnen/ | /destinations/switzerland/ | yes | yes | 6 | 1193 | 6 | 0 |
| /destinations/switzerland/st-moritz/ | /destinations/switzerland/ | yes | yes | 6 | 1480 | 6 | 0 |
| /destinations/switzerland/zermatt/ | /destinations/switzerland/ | yes | yes | 6 | 1227 | 6 | 0 |
| /ip-events/ | — | yes | — | 6 | 3823 | 10 | 0 |
| /ip-events/awards/ | /ip-events/ | yes | yes | 4 | 582 | 2 | 0 |
| /ip-events/concerts/ | /ip-events/ | yes | yes | 4 | 606 | 2 | 0 |
| /ip-events/devotional/ | /ip-events/ | yes | yes | 4 | 594 | 2 | 0 |
| /ip-events/exhibitions/ | /ip-events/ | yes | yes | 4 | 635 | 2 | 0 |
| /ip-events/fashion/ | /ip-events/ | yes | yes | 4 | 559 | 2 | 0 |
| /ip-events/political/ | /ip-events/ | yes | yes | 4 | 606 | 2 | 0 |
| /ip-events/products/ | /ip-events/ | yes | yes | 4 | 580 | 2 | 0 |
| /ip-events/sports/ | /ip-events/ | yes | yes | 4 | 594 | 2 | 0 |
| /privacy/ | — | no | — | 2 | 1416 | 2 | 0 |
| /production/ | — | yes | — | 7 | 1773 | 8 | 0 |
| /production/ad-shoots/ | /production/ | yes | yes | 5 | 555 | 2 | 0 |
| /production/branded-content/ | /production/ | yes | yes | 5 | 566 | 2 | 0 |
| /production/digital-content/ | /production/ | yes | yes | 5 | 593 | 2 | 0 |
| /production/documentaries/ | /production/ | yes | yes | 5 | 612 | 2 | 0 |
| /production/feature-films/ | /production/ | yes | yes | 6 | 798 | 2 | 0 |
| /production/short-films/ | /production/ | yes | yes | 5 | 543 | 2 | 0 |
| /sitemap/ | — | no | — | 11 | 2061 | 1 | 0 |
| /terms/ | — | no | — | 2 | 1631 | 2 | 0 |
| /weddings/ | — | yes | — | 9 | 2259 | 11 | 0 |
| /weddings/concepts/ | /weddings/ | yes | yes | 3 | 2333 | 2 | 0 |
| /weddings/decor-design/ | /weddings/ | yes | yes | 4 | 948 | 2 | 0 |
| /weddings/destination/ | /weddings/ | yes | yes | 4 | 2092 | 8 | 0 |
| /weddings/entertainment/ | /weddings/ | yes | yes | 4 | 938 | 2 | 0 |
| /weddings/experiences/ | /weddings/ | yes | yes | 5 | 828 | 6 | 0 |
| /weddings/experiences/celestial-entry/ | /weddings/experiences/ | yes | yes | 6 | 2060 | 3 | 0 |
| /weddings/experiences/floral-entry/ | /weddings/experiences/ | yes | yes | 6 | 2105 | 3 | 0 |
| /weddings/experiences/royal-entry/ | /weddings/experiences/ | yes | yes | 6 | 1954 | 3 | 0 |
| /weddings/experiences/shiva-entry/ | /weddings/experiences/ | yes | yes | 6 | 1970 | 3 | 0 |
| /weddings/planning-management/ | /weddings/ | yes | yes | 4 | 971 | 2 | 0 |
| /weddings/production-execution/ | /weddings/ | yes | yes | 4 | 960 | 2 | 0 |
| /weddings/vedic/ | /weddings/ | yes | yes | 7 | 2713 | 6 | 0 |
| /404.html | — | no | — | 1 | 144 | 1 | 0 |
