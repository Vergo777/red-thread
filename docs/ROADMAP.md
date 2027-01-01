# Delivery roadmap and acceptance gates

Principle: an immersive, beautifully composed vertical slice with working data and citations is much more valuable than a long generic feature list. Build the first successful experience end-to-end before expanding. User review at each milestone; use small branches/PRs. The owner has requested project initiation, not permission to deploy publicly or install paid services.

## Phase 0 — validate and art direct (planning session)
Deliverables:
- Confirm repo/environment, skill availability and tool setup. Check current upstream licenses and sample source fields/coverage for 1999–2008. Decide if date-specific league records and F1 results support pilot. Prove 16 May 1999 and shared title-year calculation with small script/test or explicitly documented source-backed test data. Report any gaps and strategies; don't pretend coverage.
- Seed manifest and claim/source register for 4–6 stories; candidate media with license/creator/link/status and designed fallback. Verify official/reputable sources, not thumbnails or generic image search results.
- Two original concept directions, recommended choice. At least desktop/mobile cover, date discovery spread and Tapestry spread in recommended direction; show visual references/credits, typography, colors, layout/motion and accessible variation. Prefer high-quality concept frames; if imagegen unavailable, use designed sketches and label limitation.
- ADR: confirm or revise Astro/static-first and data pipeline with rationale; data contract draft, backlog/effort/risk and escalation criteria.
- Store artifacts and status in repo. Present owner review of visual direction and genuine tradeoffs before large implementation. No full scaffold or broad data import yet.
Gate: evidence confirms pilot can be built with approved free data, architecture and concept reviewed; no rights ambiguity hidden. Owner approves chosen visual direction before Phase 1. User can explicitly authorize prototype alongside planning.

## Phase 1 — signature vertical slice (one complete experience)
Deliver a runnable static editorial homepage using confirmed stack; real data or small checked fixture with coverage explicitly documented; original masthead and design tokens, responsive editorial story, same-date reveal, 1999–2008 title bridge chart. Seed 16 May 1999 and golden years. At least one representative rights-cleared authentic photo if available for each historical subject, otherwise an attractive original rights-safe alternative. Functional keyboard-accessible chapter links and citations. Basic Tapestry selection linking to the date and source. No placeholders pretending to be final.
- Build a reusable narrative section pattern, source/references, figure/credit, thread graphic, same-date spread, accessible chart summary/table.
- Implement minimal typed data loader and deterministic join/rank tests; use verified local fixture and source manifests. No runtime third-party calls.
- Set up local dev, lockfile, CI test workflow and commands (install/build/test/e2e). Record exact commands and README.
- Test real page at 390px/768px/1440px, 320px, reduced motion, keyboard; capture screens. Compare design with approved concept; fix any issues. Do not call a design complete based on a screenshot of just the first fold.
Gate:
- Story opens cleanly, same date exactly correct, two sourced outcomes, one team does not masquerade as the other.
- Chart shows correct Ferrari constructor/United league six shared years, clear axis and legend, no fake data, source/methodology links.
- A user can jump to a chapter, click/tap a meaningful node/date, access sources, read on mobile and navigate back; no inert controls.
- No clipping/overflow or broken assets, no critical a11y issues/console errors, sensible page performance and visual rubric >=4/5 each or documented and accepted exception.
- All available automated tests/build pass; failed/unavailable checks explained. Update status and obtain user visual sign-off.

## Phase 2 — full pilot explorer + data pipeline
- Build reproducible OpenFootball and F1DB adapters/pinned snapshots, aliasing, validation, coverage and source manifests; derive date/weekend/title overlap indexes. Offline CI fixture tests + documented ingest command. Ensure source rules and licenses verified.
- Complete Tapestry for 1999–2008 with era/date jump, filters, selected event panel, source links, chart/timeline text equivalent, mobile track and deep links. Basic Red Calendar for date input and on-this-day matching (within pilot) with no-data states.
- Add Brawn story, Vodafone shared sponsor with verified dates and link type, selected 2003/2008 story scenes. Source and media manifests.
- Test multiple wins, no matches, cancelled/unknown dates, filter combinations, keyboard/touch, invalid and deep links, back/forward. Measured performance under realistic pilot data.
Gate: results reproducible from approved snapshots, curated vs computed edge distinctions, stable URL state; data quality and visual QA pass.

## Phase 3 — full historical museum and comparative analysis
- Extend verified data back to 1950 and through latest completed events; include pre-1950 United/Ferrari background clearly separated. Add source-backed chapters, era summaries and rivalry benchmarks; check constructor championship starts 1958. Coverage reports and limitations visible.
- Develop heritage comparison plots (separate sports, field-size-aware rank/denominator, title-drought completed seasons); add sourced 2013/2008 and Dec 2026 narrative. Show differences and counterexamples.
- Build full Red Calendar (today/anniversaries/upcoming schedule, same-day/weekend discoveries, local date rule, last update). Add sharing and discoverability if worthwhile.
- Partition static data by era or range as necessary, lazy load; refine editorial photography and licensed original artwork. Review every claim, figure and asset. Add tests for data coverage, cross-sport metrics, mobile long-scroll and no-JS path.
Gate: complete content coverage honestly labelled; no forced historical parallels, no unlicensed materials, responsive/readable and performance targets measured. Independent editorial/design/code review recommended.

## Phase 4 — operationalize & launch (requires approval)
- User reviews staged preview, sources, credits/disclaimer, design, performance and intended public visibility. Fix findings; run independent final regression.
- Configure reviewed CI and scheduled snapshot refresh; workflow least privilege, last good artifact retained, failure reporting and data quality validation, manual review of editorial/asset changes. Set realistic cadence (daily/weekly or after race; avoid live data dependency). No automated speculation or unsupported facts.
- Publish with explicit owner approval, preferably static GitHub Pages (verify account/page conditions and base path) or chosen free static host; set canonical URL, favicon (original), open graph, robots and sitemap. No analytics, custom domain costs, rights payments or infrastructure surprises.
Gate: release assets and sources legally cleared, links and deep routes verified, mobile and a11y signed off, rollback/regenerate documented. Record released commit, snapshot revisions, date and known limits.

## Phase 5 — iterative refinements (optional)
Data-derived annual story, saved/shareable selections, calendar feed if useful, wider motorsport/football variations only if owner requests. Prefer measurable visitor utility to feature churn. A small cycle: seek feedback -> hypothesis -> targeted change -> reproduce check -> review -> retain/revert.

## Test matrix & regression minimum
| Area | Required examples |
|---|---|
| Data | 16 May 1999 exact date; United 2–1; Ferrari driver places 1/2; six title overlap years; local date/weekend; excluded unfinished race/qualifying/sprint; aliases, missing dates, duplicate IDs, title scope and pre-1958 rule |
| Content | all displayed claims and photos have approved evidence/license or explicitly labelled draft; captions accurate; title year vs date; no false quote or unmarked AI archive |
| UI | landing, chapter nav, timeline deep link/filter/date selection/reset, calendar no data, source details, Back/Forward, no-JS/reduced motion |
| Geometry | 320, 390, 768, 1440 widths; zoom 200%; mobile portrait/landscape as appropriate; no text cuts or unexpected scroll; art direction rubric |
| Accessibility | semantic order, keyboard focus/trap, screen reader summary, contrast, accessible names, no hover-only content, automated axe and manual test |
| Perf | cold load/throttled mobile representative run, assets sizes, LCP/CLS/INP where measurable; no excessive JS/hydration; no browser console errors |
| Build | clean clone documented install/commands, deterministic artifacts, lint/type/unit/pipeline/e2e, CI status, no secrets |

Record observed tests/results, screenshots/paths and remaining problems. For each task in docs/STATUS.md keep a concise handoff: current phase, completed, actual validation, next task, open decisions. If blocked, make useful safe progress and report exactly what is missing; never silently waive acceptance criteria.
