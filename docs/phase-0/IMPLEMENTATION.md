# Implementation plan for owner review

Phase 1 delivers one finished editorial route from cover to shared-date discovery and the ten-year title chart. The [ADR](../decisions/0001-static-editorial-and-pinned-data.md), [contract](CONTRACT.md), [pilot audit](DATA-AUDIT.md), [claim register](STORIES.md), and [imagery research](MEDIA.md) travel together into implementation.

## Phase 1 backlog in dependency order

| Step | Work | Effort | Acceptance evidence |
|---|---|---|---|
| 1 | Confirm the chosen art direction and imagery placement. Pin a supported Node/Astro toolchain and establish npm scripts, lockfile and build/test CI. | Small | Clean checkout installs and builds offline after dependencies are cached. Build outputs preview under root and a repository base path. |
| 2 | Transcribe the audited source-backed fixture into the versioned contract, with result and season coverage separate. Write targeted tests before the chart. | Small | 16 May exact score, date, constructor P1/P2, one Ferrari race win, six shared years and ten complete title rows. Unknown coverage and linked season precision have explicit checks. |
| 3 | Build the original masthead, art-led cover, chapter, paired result spread, inline evidence and asset credits. | Medium | Compare first viewport and reading rhythm to the approved frames at desktop and mobile. Verify historical captions and source destinations. Story and results available with JavaScript disabled. |
| 4 | Build the title tracks, legend, focusable details and equivalent table. Connect the shared date and title-year view with stable links. | Medium | A reader can use keyboard or touch to jump into the story, open a meaningful detail, read sources and navigate back. Chart and table agree across all ten years. |
| 5 | Run accessibility, visual, link and performance checks. Fix regressions and capture review evidence. | Medium | Screenshots for hero, chapter, date and chart at 390/768/1440. Check 320, 200% zoom, keyboard, reduced motion and no JS. No clipping, inert controls, broken links or critical accessibility issues. |

Effort is relative to this slice. The acceptance run should include typecheck, format/lint, unit, data/asset validation, build and browser tests. Document actual commands in Phase 1. Use the project’s visual rubric target of at least 4/5 per dimension and record specific exceptions for review. Measure mobile LCP ≤2.5 s and CLS ≤0.1 under a recorded throttled profile and report measured interaction latency against the 200 ms target when the tooling supplies it. Target less than 150 kB gzip initial JS.

## Dependencies, risks and escalation

- **Archive image quality and context.** Preserve full-size image metadata and exact event captions. If crop, permissions or depicted subject cannot be confirmed, use the artboard’s original graphic. Commercial exact-date Monaco imagery would require a separate owner decision.
- **Coverage divergence.** Fail the ingest on missing dates, duplicate official winners or championship conflict. Compare pinned source and official standings, record exceptions before expanding, and keep the Phase 1 data slice independent while a source issue is investigated.
- **Timeline accessibility and fidelity.** Treat the table and stable detail targets as core. If mobile chart density compromises labels or targets, simplify the geometry and keep the readout. Escalate a visual direction change or an accessibility exception to the owner.
- **Dependencies and publishing.** Defer optional modules until a measurable need. Phase 2 adds reproducible full-pilot adapters, candidate bundle diffing, filters, date picker and documented edges. Phase 3 adds extended history and scoped comparison. Phase 4 requires explicit launch approval. Platform setup, commercial licensing and external spend require owner approval.

The next authorized action after this review is Phase 1 only.
