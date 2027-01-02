# Project status

**The Phase 1 single-page revision is ready for owner review.**

The owner requested a continuous, visually more mature article after reviewing the first hybrid implementation. The new page starts with an original full-bleed cover, then moves through a narrow reading column, archive interludes and a full-width 1999 result spread. The chronology, historical exhibits, title comparison and evidence all live in one document. The five prior exhibit links lead to the matching inline locations. [Decision](decisions/0004-single-page-longform.md) · [Desktop and Android captures](phase-1/single-page/REVIEW.md) · [Handover](HANDOVER.md)

## Observed checks

- Formatting and Astro/TypeScript checks passed. All six fixture cases passed. Both root and `/red-thread` static builds passed seven Chromium regressions, including a check for zero additional document requests during the 1999, 2003 and year-selection path.
- Reviewed the revised layout and decoded media at 320, 390, 720, 768 and 1440 CSS pixels. Desktop and Android captures cover seven key states. Keyboard, touch, browser Back, reduced motion, JavaScript-disabled navigation and automated axe passed. The 720 CSS pixel viewport at 2× checks reflow at a simulated zoom-equivalent width. Manual browser-toolbar zoom and spoken screen-reader checks remain open.
- The cover is original generative abstract art, with local desktop and mobile WebPs. Historical plates are labeled illustrations and credit linked documentary candidates. Wikimedia originals remained unavailable at the prior Cloud rights check.

## Baseline and next gate

Phase 0 remains complete at `af51484`. The three-concept review is at `fca73a0`, based on migration revision `23b28c1`. The first hybrid implementation at `14cc112` remains in history. Phase 1 approval, Phase 2 and publication are separate gates. [Phase 0 data audit](phase-0/DATA-AUDIT.md) · [Prior hybrid review](phase-1/hybrid/REVIEW.md)
