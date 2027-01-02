# Phase 1 human-centred story review

Base: `4e291f3` on `phase-1/historical-vault`. Direct implementation in this session, no delegation; original approved design preserved. No publication attempted.

## Checks

| Check | Result |
| --- | --- |
| Formatting | Passed |
| Astro diagnostics | 0 errors, warnings or hints (30 files) |
| Data tests | 8/8 passed |
| Root static build | 6 routes built |
| Root Playwright | 8/8 passed |
| /red-thread static build | 6 routes built |
| /red-thread Playwright | 8/8 passed |

The browser tests include all 18 archive images plus the cover loading correctly at multiple widths, 320–1440 px page overflow, fragment and historical redirect resolution, keyboard focus, no JavaScript, touch, reduced motion, the appendix values, new figure values and axe. A first run identified a missing space in the reference table's accessible caption and 320px masthead overflow; fixed and rerun at both paths.

[Desktop screenshot review](screenshots/desktop.jpg) · [Mobile screenshot review](screenshots/mobile.jpg). Screenshots were captured from the actual static build at 1440 × 900 and 390 × 844, with additional 768 × 1024 inspection and reduced motion. Inspected the cover, opening, paired images, waiting and leadership figures, 2008 graphic and return/ending. All photo source files were also visually inspected. The screenshot montages precede the 320px-only nav fix and table caption whitespace correction; the post-fix automated checks cover both.

This execution workspace obtained the exact base revision via GitHub's API and reconstructed the source files, because direct authenticated Git clone was unavailable. Used locked npm dependencies, Node 24.24.0 (same major, not repo-pinned 24.12.0), and an isolated Chromium 158 executable extracted from the npm @sparticuz/chromium package after the system browser wrapper and Playwright download failed. No repository dependency or lockfile changes. GitHub Actions, spoken screen-reader testing, manual browser-toolbar zoom, and owner review are not marked passed here. See [photo gaps](PHOTOGRAPHY.md) and [sources](SOURCES.md).
