# Suggested architecture — static-first with reproducible data

Status: proposed, to validate and record in an ADR during Phase 0. No application scaffold yet.

## Why this architecture
This is an editorial product with a small current-data component, not a transactional app. Most queries can be precomputed. Prioritize a fast, search-friendly, reader-friendly site, no backend credentials and no ongoing paid compute. Prefer minimal dependencies; build the distinctive visual system directly rather than imposing a component library aesthetic.

## Proposed stack
- **Astro + TypeScript**, static output, structured content collections or typed data modules, CSS custom properties / bespoke styles. Astro's mostly static rendering plus islands fits magazine pages and progressive enhancement. Evaluate against Vite + static framework if needed; avoid Next server/runtime unless evidence requires it. React islands or vanilla TS only where stateful, do not hydrate entire story.
- **SVG + D3 modules** for date scales, paths, layout/axes and real data charts; use DOM/semantic text for accessibility. Native CSS/IntersectionObserver; choose animation library only if measured interaction complexity justifies it. Use Canvas only for measured large-volume explorer performance with accessible parallel content.
- **Python** (version documented/pinned) for source adapters, validation and derived insights; DuckDB or standard SQL/Python libraries for joins, optional Parquet internally. Export versioned compact JSON/CSV for browser; no persistent web DB. Use simple SQLite/DuckDB local only if useful. No network request per visitor beyond static hosting.
- **Vitest** (TS unit), **pytest** (Python), **Playwright Test** for key reader flows and screenshots, optional axe-core accessibility integration. Run via package scripts and CI. Choose current compatible pinned versions, no packages merely for decoration.
- **GitHub Actions** build/test, scheduled refresh only after data licensing and validation approved. Cache safe dependencies; restricted workflow permissions; lockfile; no unreviewed external scripts. Deploy only with approval: GitHub Pages (this repo is public; verify plan/current Pages behavior) or static hosting. Verify base path /red-thread/ for Pages, asset urls and dynamic deep links; use a custom domain later optionally. No paid services required for initial build.
- **No runtime AI**. GenAI can assist design/research/coding, but all public facts curated or derived deterministically.

## Proposed repository layout
```
/
  AGENTS.md
  README.md
  START_HERE.md
  docs/
    PRODUCT.md DESIGN.md DATA.md ARCHITECTURE.md ROADMAP.md
    CODEX.md SEED_STORIES.md STATUS.md decisions/
  design/                  # approved concept frames, notes and visual evidence (licensed)
  src/
    pages/                 # story/index, tapestry, calendar, methodology/credits
    components/            # editorial blocks, timeline, calendar, sources/credits
    content/               # reviewed editorial stories, metadata, claims
    data/                  # small typed generated public artifacts (or public/data)
    lib/                   # types, formatting, selectors, accessible summaries
    styles/                # design tokens, editorial components
  pipeline/
    adapters/              # openfootball, f1db; swappable and tested
    normalize/             # canonical data and alias map
    derive/                # join rules and insights
    schemas/               # versioned contracts
    tests/fixtures/        # small legal source samples incl. known dates
    scripts/               # reproducible ingest/compute/export
  data/
    manifests/             # source, revision/checksum, coverage and rights
    curated/               # source-backed event links and citations
    assets/                # photo metadata and license review records
  public/
    media/                 # approved responsive derivatives and credits
  tests/                   # e2e, screenshots, unit (or colocated unit tests)
  .github/workflows/       # CI; future refresh and deployment gated
```
Avoid building every directory upfront; grow from the vertical slice. Keep generated data separated and mark it as generated; regenerate, don't manually patch it. Large archives in ignored local cache or release artifact only after rights review; check payload sizes.

## Data pipeline
```
Pinned source snapshots + source/asset manifest
  -> adapters (raw-to-normalized, preserve source record locator)
  -> validations + coverage report (stop on unexpected/excess critical failures)
  -> derived queries (same-date/weekend/title overlap)
  -> join curated evidence and approved editorial stories
  -> deployment-ready JSON/CSV (schema, generated timestamp/cutoff, sources)
  -> static build with typed validation + accessible narrative views
```
Initial development use offline immutable, rights-cleared small pilot fixtures (actual verified facts only), and a repeatable longer-run ingest. Include explicit demo marker for any mock. Avoid broad remote dependency on every build; CI tests use offline fixtures. On scheduled refresh generate candidate artifact/diff and validate; preserve last good dataset if upstream fails; later automate publication of low-risk results only after review policy. Manually sourced claims/media need human review.

## Interfaces
- Stable, versioned data contract shared with frontend through exported schema + types. Fail loudly on incompatible version. Date-only strings handled without UTC shift; use deterministic display format and UK locale defaults.
- URL state: /?chapter=... or #chapter; /tapestry/?year=1999&connection=same_day#event-...; /calendar/?date=1999-05-16 (final routes confirmed during design). Shareable and base-path safe. On no JS render key content and tables; interactive add-ons load lazily.
- No SSR service/API initially. If future larger data cannot fit, partition by era/year and lazy fetch static indexes; if still insufficient record measured bottleneck and ADR before adding server.
- Story copy is structured text/Markdown with typed scene manifests, event IDs, claim refs and credits; render static. Do not interpolate untrusted upstream HTML. Sanitize any content markup and validate URLs. No analytics unless explicitly approved; use privacy-preserving metrics if added.

## Quality budget (targets, not claims)
- Representative mobile 4G/Lighthouse: aim LCP <=2.5s, CLS <=0.1, INP <=200ms on typical measurable runs, report conditions/results. Keep initial JS small (target <150 kB gzip initial JS before justification), lazy load heavy explorer and below-fold images; use AVIF/WebP derivatives with source dimensions/srcset and credits. Avoid blocking fonts; local subsets where licensed.
- WCAG 2.2 AA intent: visible focus, contrast, correct headings/navigation, no critical axe issues, keyboard/touch, reduced motion, semantic alternatives; test zoom and common mobile.
- Deterministic output ordering; tests for all calculations and data status, source/asset validation, link checking and absence of secrets. Browser errors/no broken media or controls; screenshot review across viewports as in DESIGN.
- Run lint/format/typecheck/unit/pipeline tests/build/e2e/asset & data checks in CI. Establish actual commands in Phase 1 (e.g. npm run check, npm test, npm run build, npm run test:e2e; python -m pytest pipeline/tests and a documented ingest/build command). Never claim commands exist before implementing them.

## Decisions / risk register
- Incomplete historical football competitions/dates: publish only verified coverage and use narrower pilot; add datasets only with explicit permissions.
- Licensed photo scarcity: early asset sourcing spike; use original editorial graphic fallback, not synthetic archive. Rich narrative does not depend on every proposed photo.
- Cross-sport comparison: separate metrics/denominators; no causal claims; always include differences and uncertainty.
- Data freshness/rate: immutable pinned snapshots, update only as needed; fallback stale snapshot with timestamp.
- Scope creep: no live score dashboard, accounts, API or full graph engine until the signature experience is proven.
- Performance/scroll fatigue: small islands, native scroll, progressive enhancement, measure on mobile; reduce motion.
- Brand and copyrights: independent name, no official endorsement, source rights review. Before public site deployment, owner approves visibility and content.
