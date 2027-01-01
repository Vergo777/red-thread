# Project status

**1 January 2027 — Phase 0 review ready. Owner approval pending.**

## Completed

- Validated the pilot at pinned revisions. OpenFootball England (CC0 1.0) contains 3,800 top-flight fixtures across the ten full football seasons, including 380 for United. F1DB (CC BY 4.0) has 173 main race records in the ten F1 years. The source probe confirms 16 May 1999 and shared title years 1999, 2000, 2001, 2003, 2007 and 2008. [Source pins, sample rows, coverage and reproduction](phase-0/DATA-AUDIT.md)
- Seeded six stories with claim-level evidence and media decisions. The exact-day Old Trafford photo is a licensed candidate. The exact-day Monaco options found require commercial licensing, so the first slice can use original race artwork with contemporary Ferrari images in separately captioned context. [Claims](phase-0/STORIES.md) · [Rights and fallback register](phase-0/MEDIA.md)
- Delivered two responsive design concepts and recommend Impression. [Owner review and rendered frames](phase-0/REVIEW.md)
- Proposed Astro static HTML, TypeScript and CSS for the client, Python for future source adapters, and a fixture-based first slice. Verified the Astro architecture against Context7 documentation. [ADR](decisions/0001-static-editorial-and-pinned-data.md) · [Contract](phase-0/CONTRACT.md) · [Backlog](phase-0/IMPLEMENTATION.md)

## Validation and remaining work

- Browser checks completed with Playwright MCP on both artboards at 320px, 390px, 768px and 1440px. Impression’s keyboard, touch, Back, reduced-motion and no-JavaScript paths were exercised. The review has the screenshot evidence, fixes and limitations. [Checks](phase-0/REVIEW.md#what-was-checked)
- Phase 0 audited pinned F1DB YAML and recorded the publisher’s CSV ZIP digest. Verifying the released bytes and CSV adapter parity is Phase 2 work. Official football and race sources back the Phase 1 fixture.
- Application build, CI, complete accessibility and performance gates begin in Phase 1. Archive candidates require original-media, derivative and credit checks before use.

## Environment and orchestration

- Local review branch `phase-0/review`, created from clean `main` at `d787eb4`. GitHub connector returned no matching issues or pull requests. Node 24.12.0, Python 3.10.12, Context7, ImageGen and Playwright MCP were available. Local HTTP bind for concept review used an approved localhost command.
- This surface exposes direct model/effort overrides. The roles were applied by scoped prompts using the project TOMLs. Root’s precise model, effort and speed were unavailable for independent confirmation. Worker launch settings were `source_researcher` on `gpt-6.2-sol` Medium for data and `design_lead` on `gpt-6.2-sol` High for art direction. Two bounded workers, with no premium review. The coordinator reran the source probe and inspected the browser captures.

## Next gate

Owner reviews the design, imagery and Phase 1 scope in the [Phase 0 review](phase-0/REVIEW.md). After explicit approval, this same session can coordinate the Phase 1 vertical slice. Publication requires its own later approval.
