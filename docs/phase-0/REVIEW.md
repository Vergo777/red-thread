# Phase 0 review

**Recommendation:** Approve **Impression** as the Phase 1 design direction, with the static-first architecture and the two-scene data scope. Lead with the dark illustrated cover, turn to a warm paper prologue and shared-date spread, then return to ink for the two-track title chart. The cream **Timing Sheet** is the alternative if the publication should feel closer to a period programme, with condensed sans typography, a date-led spread and a standings ledger.

## View the design

The linked screenshots are the browser-rendered visual reference for approval. The self-contained HTML artboards let reviewers read them at other widths and try the native links. Open [Impression](design/impression.html) or [Timing Sheet](design/timing-sheet.html) locally. Both use original abstract illustrations. The selected rhythm, copy hierarchy and real data are in the artboards. [Storyboard, design system and generated studies](design/README.md)

| Impression | Desktop | Mobile |
|---|---|---|
| Cover | [1440 × 900](design/screenshots/impression-cover-1440.jpeg) | [390 × 844](design/screenshots/impression-cover-390.jpeg) |
| Prologue | [1440px](design/screenshots/impression-prologue-1440.jpeg) | [390px](design/screenshots/impression-prologue-390.jpeg) |
| 16 May 1999 | [1440px](design/screenshots/impression-shared-date-1440.jpeg) | [390px](design/screenshots/impression-shared-date-390.jpeg) |
| The Tapestry | [1440px](design/screenshots/impression-tapestry-1440.jpeg) | [390px](design/screenshots/impression-tapestry-390.jpeg) |

[Impression tablet cover](design/screenshots/impression-cover-768.jpeg) · [Timing Sheet desktop cover](design/screenshots/timing-sheet-cover-1440.jpeg) · [Timing Sheet mobile cover](design/screenshots/timing-sheet-cover-390.jpeg) · [Timing Sheet shared date](design/screenshots/timing-sheet-shared-date-1440.jpeg) · [Timing Sheet title ledger](design/screenshots/timing-sheet-tapestry-1440.jpeg)

## Approval decisions

1. Choose **Impression**, **Timing Sheet**, or specific requested changes. Impression gives the date discovery a clear visual centre and makes the title relationships legible without a table interaction. Timing Sheet is quieter, more typographic and easier to extend as a dense season reference.
2. Approve or revise the Phase 1 imagery proposal. Use the exact-event United celebration photograph after crop and credit sign-off. Pair it with labelled original Monaco artwork. A separately captioned era photograph can show the Ferrari of the period.
3. Approve the Phase 1 scope and the static-first ADR. Start with only the verified 16 May result pair and the 1999–2008 title series. Keep the full date explorer and bulk ingestion for Phase 2.

[ADR](../decisions/0001-static-editorial-and-pinned-data.md) · [Implementation plan and acceptance checks](IMPLEMENTATION.md) · [Draft contract](CONTRACT.md) · [Data audit](DATA-AUDIT.md) · [Six-story claim register](STORIES.md) · [Imagery and licence register](MEDIA.md)

## What was checked

- Playwright MCP in Chromium against the local artboard server. Both boards returned HTTP 200 with one main heading, ten data rows, decoded images and zero horizontal document overflow at 320, 390, 768 and 1440 CSS px. The final capture sweep recorded zero console errors or warnings. Inspected the saved layouts for hierarchy, line breaks, paired-result alignment, illustration/credit proximity and mobile chart readability.
- Impression at 390px with reduced motion. Keyboard focus exposed the skip link and Enter jumped to the main landmark. Chapter and chart links reached the shared date and 1999 detail. Enter opened the title table and Back returned to the shared date. A separate touch context with JavaScript disabled navigated from the cover to the 1999 evidence panel and opened all ten table rows. The Sources nav reached the local method section. Seven sampled text and chart-mark palette pairs ranged from 6.87:1 to 15.46:1.
- Fixed a mobile capture overlap from the hidden skip link, then verified it remained visible on focus and hidden after navigation. Added an inline favicon to each board to resolve Chromium’s missing-file request. Used the accessible official F1 team history in place of the Ferrari chronology PDF that returned a bot challenge.
- Confirmed every title table row against the documented fixture and inspected the shape and line encodings of the chart. The artboard shows one preselected 1999 detail and a functional native table disclosure. General year selection is Phase 1 implementation work. The proposed illustration or photograph swap, final crop, portable font files, axe, screen-reader, zoom and throttled performance checks belong to the implementation gate.

Phase 0 ends here. Resume in the same coordinating session after the owner approves the direction and authorizes Phase 1.
