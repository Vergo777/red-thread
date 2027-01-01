# Project status

**Phase 1 historical vault hybrid is implemented and ready for owner review.**

The owner selected **Living Tapestry + Red Archive** after the three-concept review. The branch `phase-1/historical-vault` builds an Astro chronology and five stand-alone exhibits, with **Jump to a year** as a direct path to the ten audited comparison years. The validated fixture and static build configuration provide the data and infrastructure for the new presentation. [Hybrid decision](decisions/0003-tapestry-archive-hybrid.md) · [Implementation review and captures](phase-1/hybrid/REVIEW.md) · [Handover](HANDOVER.md)

## Observed checks

- Formatting and the Astro/TypeScript check passed. Six fixture cases passed. Root and `/red-thread` static builds each generated six routes and passed all six browser regressions with the installed system Chromium.
- Visual checks covered 320, 390, 720, 768 and 1440 CSS pixels. Desktop and Android captures show the opening, chronology, 1999 crossing, Archive and the year lookup. Reflow, keyboard, touch, browser Back, no JavaScript and reduced motion passed. Axe passed the main view and five exhibits at 1440 and 390. Browser-toolbar zoom and spoken screen-reader checks remain open.
- In one cold 390 × 844 Chromium run simulating 1.6 Mbit/s download, 150 ms latency and 4× CPU slowdown, responsive WebP reduced observed LCP from 2.75 seconds to 1.06 seconds. The final observed layout shift score was 0. [Measurement notes](phase-1/hybrid/REVIEW.md#verification)
- Wikimedia’s original file host returned HTTP 403 under Cloud policy. Production chapters use labeled original illustrations with linked, credited documentary candidates. Licensed file retrieval and crop review remain open. [Photo records](phase-1/vault/REVIEW.md#photo-rights-and-availability)
- The implementation used the coordinator session without further worker assignments. The prior concept review used one Sol 6.2 High design assignment and one Astra 6.3 Low critique. [Concept review](phase-1/vault/REVIEW.md)

## Baseline and next gate

Phase 0 remains complete at `af51484`. The selection package at `fca73a0` is based on migration revision `23b28c1`. The rejected Impression acceptance evidence remains available at `ca0ccb4`. Owner review of this implementation is next. Phase 2 and publication remain separate gates. [Phase 0 data audit](phase-0/DATA-AUDIT.md) · [Impression review](phase-1/REVIEW.md)
