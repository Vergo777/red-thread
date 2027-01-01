# Project handover

Prepared 1 January 2027 for Codex Cloud migration review. The Red Thread is an independent static editorial project about Manchester United and Scuderia Ferrari. The owner approved the **Impression** direction and authorized the Phase 1 slice. More phases and publication still require their own review.

## Where work stands

| Work | State |
|---|---|
| Phase 0 validation and art direction | Complete at `af51484`. The owner chose [Impression](phase-0/REVIEW.md). Both artboards and their responsive reference screenshots are in Git. |
| Phase 1 implementation | Saved as unfinished work at `4ed7e49` on `phase-1/wip` and included in the migration review branch. Astro, static styles and artwork, the fixture, a working title-year detail mechanism, testing scripts and a checks workflow are present. |
| Phase 1 acceptance | Pending. Root and repository-subpath builds and Playwright tests passed after the migration branch repaired axe typing and preview process setup. Type and fixture checks passed. Formatter, visual and asset work remain below. The detailed Phase 1 gate remains in [ROADMAP.md](ROADMAP.md). |
| Phase 2 full pilot, Phase 3 broader chronology and Phase 4 launch | Backlog. See [ROADMAP.md](ROADMAP.md). No hosting configuration or production service is needed for this checkpoint. |

## Architecture and data

- Astro static output with TypeScript and custom CSS. [ADR 0001](decisions/0001-static-editorial-and-pinned-data.md) records the rationale. `src/pages/index.astro` assembles one editorial route. `src/components/` owns the masthead, illustrations, shared date, title comparison and sources. `src/styles/editorial.css` derives from the approved artboard. The repository subpath is set by `RED_THREAD_BASE`.
- `src/data/contract.ts`, `fixture.ts`, `derive.ts`, `validate.ts` and `index.ts` validate a versioned fixture at build time. The data audit pinned OpenFootball and F1DB and independently checked the official standings. Phase 1 contains one same-date fixture and the completed title comparison inputs across ten years (ten league winners and ten constructor winners). The two result sets use calendar-date and comparison-year precision respectively.
- On 16 May 1999 United beat Tottenham 2–1, while Schumacher and Irvine finished P1 and P2 for Ferrari at Monaco. The shared title years are 1999, 2000, 2001, 2003, 2007 and 2008. Only the dated pair is in the public event fixture. Phase 0 profiled 380 United matches and 173 Grands Prix, which is evidence for later ingestion. The generated title details use native fragments and CSS and the equivalent table uses a native disclosure. [Coverage and pinned records](phase-0/DATA-AUDIT.md) · [Contract](phase-0/CONTRACT.md) · [Claims](phase-0/STORIES.md)
- Source-backed comparison uses football season-ending year and F1 constructors’ calendar year. Keep the separate F1 engine and constructor IDs. Gold marks represent a computed relationship under a stated rule. Documented links such as Brawn and Vodafone enter in Phase 2. Publish only verified records in the relevant scope.
- No runtime accounts, database, telemetry or third-party data calls. The original plates are local SVGs. Charter WOFF2 files are from Matthew Butterick’s conversion of the permissively released Bitstream Charter package. The original notice is bundled byte-for-byte under `src/styles/fonts`; the release archive SHA-256 is `b40297f1a615f94594bdad0995848eb2223fb53ccb4ea197cabf24439bd811c9`. [Charter source and licence notice](https://practicaltypography.com/charter.html)

## Start and verify

From the repository root in the migration branch, provision the Node version in `.nvmrc`, then run:

```bash
bash scripts/bootstrap-cloud.sh
npm test
npm run build
npm run dev -- --host 127.0.0.1 --port 4321
```

The page is available at loopback port 4321. For review checks use `npm run format:check`, `npm run check`, `npm test`, `npm run build`, then `npm run test:e2e`. Repeat build and browser tests with `RED_THREAD_BASE=/red-thread` on both commands. The browser runner owns its separate preview on 4317. [Cloud and network setup](CODEX_CLOUD_MIGRATION.md)

## Known issues and next work

1. Diagnose the formatter’s `Illegal instruction` on the VPS and rerun `npm run format:check` in the Cloud runtime. The bootstrap does not declare a format or typecheck pass.
2. Complete implementation visual review in Browser Use or Chromium. The migration smoke suite passed five tests at each base path and exercised the data, keyboard, touch, reduced motion, no JavaScript, Back, deep links, local paths, decoded media, axe and responsive overflow. Phase 0 Chromium screenshots are design reference evidence. Capture Phase 1 native-size screenshots and compare the cover, chapter, shared date and chart. Check 200% zoom, actual screen-reader behavior, external sources and throttled mobile performance.
3. Finish the image decision from the [rights register](phase-0/MEDIA.md). The WIP uses the approved illustrations for both sides. The reviewed Seán Murray image is a candidate for Old Trafford. Fetch the authorised original again in a scoped session, record its digest, inspect the crop, retain the correct licence/credit, and make derivatives only after review. The exact-date Monaco result should use original art in the absence of a licensed archive photo. A period Ferrari figure belongs in separately captioned context.
4. Reconcile actual captures with the [Impression storyboard](phase-0/design/README.md) and record accepted differences. Update status and obtain the Phase 1 milestone review. The Phase 2 CSV release checksum, adapter parity, complete date explorer and later stories remain downstream.

## How to resume as coordinator

Open `migration/codex-cloud` or the reviewed successor branch in a fresh Cloud task once GitHub can see it. Read `AGENTS.md`, then `STATUS.md`, this handover, and the relevant scope and acceptance gate. Ask the coordinator to resume Phase 1 from the checkpoint and run the prerequisite checks. Use the budget and worker bounds in [ORCHESTRATION.md](ORCHESTRATION.md). Keep evidence and decisions in Git so future sessions can resume from a specific ref.
