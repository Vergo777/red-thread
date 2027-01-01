# Phase 1 acceptance review

The Red Thread is ready for owner review of the Impression vertical slice. The build presents the 16 May 1999 football and Monaco results, a ten-year title comparison with six shared years, and source and methodology notes. The fixture covers one shared date and the completed titles across comparison years 1999–2008. [Phase 1 gate](../ROADMAP.md#phase-1--signature-vertical-slice-one-complete-experience)

## Chromium captures

The covers are viewport screenshots at 1440 × 900 and 390 × 844. The chapter, shared-date, chart and source images capture the complete section at those widths. Compare with the [approved storyboard](../phase-0/design/README.md#impression-storyboard).

| Scene | Desktop | Mobile |
| --- | --- | --- |
| Cover | [1440 px](screenshots/cover-1440.jpg) | [390 px](screenshots/cover-390.jpg) |
| Prologue | [1440 px](screenshots/prologue-1440.jpg) | [390 px](screenshots/prologue-390.jpg) |
| 16 May 1999 | [1440 px](screenshots/shared-date-1440.jpg) | [390 px](screenshots/shared-date-390.jpg) |
| Tapestry | [1440 px](screenshots/tapestry-1440.jpg) | [390 px](screenshots/tapestry-390.jpg) |
| 2002 evidence | [1440 px](screenshots/evidence-2002-1440.jpg) | [390 px](screenshots/evidence-2002-390.jpg) |
| Sources | [1440 px](screenshots/sources-1440.jpg) | [390 px](screenshots/sources-390.jpg) |

Additional captures include the [tablet cover](screenshots/cover-768.jpg), [tablet chart](screenshots/tapestry-768.jpg), [320 px cover](screenshots/cover-320.jpg), [320 px chart](screenshots/tapestry-320.jpg) and [expanded title table at 200% browser zoom](screenshots/tapestry-200-percent.jpg).

| Impression rubric | Score | Observation |
| --- | --- | --- |
| Editorial layout | 5/5 | The dark cover, paper prologue, paired date and carbon chart follow the approved sequence. |
| Typography | 4/5 | Charter retains the intended cover and prologue line breaks. The main date clears its subtitle and season ranges stay together. |
| Media and credits | 4/5 | Both scene-specific plates are labelled as original illustrations and credited in Sources. Documentary photographs remain an option after file review. |
| Data and relationship marks | 5/5 | Direct track labels, two mark shapes, bridges and the table carry the same title data. The date stitch has its own written rule. |
| Mobile composition | 4/5 | The narrative and date spreads stack cleanly. The mobile chart takes more vertical space than the concept to support 44 px year targets. |
| Interaction | 4/5 | Native URL fragments support direct links and Back. Selection scrolls to the evidence after the chart on mobile. |
| Motion | 5/5 | The static composition reads at full strength in reduced-motion and no-JavaScript contexts. |
| Accessibility | 4/5 | Tested keyboard focus, chart link names, disclosure, document reflow and axe. Spoken screen-reader behavior remains unverified. |
| Browser performance | 4/5 | The throttled cold mobile run loaded only local resources and required zero page scripts. |

## Environment and validation

- Cloud reported the same source version as the latest published environment. The clean checkpoint was `migration/codex-cloud` at `766024a`. Node 24.12.0, npm 11.6.2 and the locked dependencies were present. A fresh `npm ci` completed.
- The pinned Playwright Chromium build 1234 was missing. Downloading it returned HTTP 403 under the existing Cloud policy. The browser run used system Chromium 156.0.8078.79 via `RED_THREAD_CHROMIUM_EXECUTABLE=/usr/bin/chromium`. The pinned default still applies in CI.
- All three repository skills and seven custom-role files were readable. The session exposed model and effort overrides and had no named-role selector. One read-only rights review successfully ran using the source-researcher instructions with `gpt-6.2-sol` and Medium requested. The executing model and effort and the root model selection, effort and speed were unavailable for independent confirmation. The coordinator handled implementation and browser QA. [Orchestration](../ORCHESTRATION.md)
- Prettier found 14 files requiring formatting. After fixing them, `npm run format:check`, `npm run check` (zero diagnostics), `npm test` (six fixture cases), and both static builds passed. Playwright passed five tests at each base path. The suite covers the exact shared-date copy, chart/table agreement, local anchors and media, keyboard, touch, history, reduced motion, no JavaScript, layout widths and axe.
- Chromium's accessibility tree exposed the selected evidence heading, descriptive year links and the expanded table. At native 200% Chromium zoom, the 1440 px viewport reflowed to 720 CSS px without horizontal overflow. Year selection and all ten table rows remained available.
- Mobile cold-load checks used 390 × 844, 1.6 Mbps down, 0.75 Mbps up, 150 ms added latency and 4× CPU slowdown. Two runs measured 0.99–1.67 s LCP, 0 CLS, around 80 KiB of encoded startup resources and zero external requests. These are local lab measurements.
- All 19 distinct external destinations resolved through the public web connector or HTTPS, including both pinned archives and licence files, both 16 May references and all ten Formula 1 standings pages.

## Items for acceptance

- Owner visual sign-off is pending. The chart uses a visible selection edge, stronger focus handling and a larger mobile target than the concept. The illustrations and chart use a static treatment.
- A spoken screen-reader pass remains open. The Cloud host lacked an available speech-enabled screen reader. Keyboard, axe and the browser accessibility tree checks are recorded above.
- The Old Trafford photograph remains a rights-reviewed candidate. Commons and the photographer confirm the event and CC BY-SA 2.0. The original download failed through the Cloud proxy, so an independent digest and crop review remain open. The 1999 Monaco podium photo remains a commercial reference. The approved original plates cover both subjects for Phase 1. [Rights register](../phase-0/MEDIA.md)
