# Project handover

The Red Thread is an independent static editorial project about Manchester United and Scuderia Ferrari. The owner approved **Impression** and authorized the Phase 1 slice. The current build is at the [Phase 1 acceptance gate](phase-1/REVIEW.md). Further phases and publication require approval.

## Where work stands

| Work | State |
|---|---|
| Phase 0 validation and art direction | Complete at `af51484`. The owner chose [Impression](phase-0/REVIEW.md). Both artboards and their responsive reference screenshots are in Git. |
| Phase 1 implementation | Saved as unfinished work at `4ed7e49` on `phase-1/wip` and included in the migration review branch. Astro, static styles and artwork, the fixture, a working title-year detail mechanism, testing scripts and a checks workflow are present. |
| Phase 1 acceptance | Awaiting owner review. The Cloud review corrected visual and keyboard defects and records the captured site, validation and remaining checks. [Review evidence](phase-1/REVIEW.md) · [Gate criteria](ROADMAP.md) |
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

If provisioning the pinned browser is blocked and an installed compatible Chromium is available, set `RED_THREAD_CHROMIUM_EXECUTABLE` to its executable path for `npm run test:e2e`. Leave the variable unset for the pinned CI browser. In this Cloud instance, the exact Node runtime was restored under `/workspace/red-thread-tools/node-v24.12.0-linux-x64/bin` and can be prepended to `PATH`.

## Open review items

- Review the [Phase 1 screenshots and test results](phase-1/REVIEW.md) for visual sign-off. That record tracks manual assistive-technology coverage.
- The shared-date spread uses the approved original illustrations. Seán Murray’s Old Trafford photograph remains a candidate if the original can be retrieved, hashed and reviewed in an authorized session. The exact-date Monaco podium asset remains a commercial reference. [Rights register](phase-0/MEDIA.md)

## How to resume as coordinator

Read `AGENTS.md`, [STATUS.md](STATUS.md) and the [Phase 1 acceptance evidence](phase-1/REVIEW.md). Address feedback within Phase 1 until the owner approves the gate. Use the budget and worker bounds in [ORCHESTRATION.md](ORCHESTRATION.md).
