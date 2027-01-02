# Project handover

The Red Thread is an independent static editorial project about Manchester United and Scuderia Ferrari. The owner approved the single-page layout after reviewing the Living Tapestry and Red Archive hybrid. The latest Phase 1 pass implements the reporting, photography and graphics revision from `32f9ff6`. The current gate is Phase 1 owner review. [Status](STATUS.md) · [Single-page decision](decisions/0004-single-page-longform.md) · [Feature decision](decisions/0005-reported-feature-and-photography.md)

## Architecture and evidence

- `src/pages/index.astro` contains the narrative. `src/content/vault.ts` holds the close citations. `src/content/photos.ts` holds source names, photographer credits, rights and crops for the locally served images. The archive redirect page preserves all five prior exhibit URLs.
- `src/components/SameDay.astro` uses the pinned event pair. `BrazilTitles.astro` uses published 2008 race and standings evidence and calculates the displayed totals. The title-year lookup retains the ten validated comparison years, fragment links and native disclosure table. All reports outside the fixture are chapter evidence. [Reporting notes](phase-1/reported-feature/SOURCES.md) · [Photography](phase-1/reported-feature/PHOTOGRAPHY.md)
- Phase 0 validated the pinned results and title fixture at `af51484`. Historic design packages remain in `docs/phase-1/`. Phase 2 ingestion, the wider date explorer and publication are downstream of owner approval.

## Build and verify

Use the exact Node version in `.nvmrc` and the lockfile. Use `bash scripts/bootstrap-cloud.sh` on a fresh checkout. This instance has the pinned Node binary at `/workspace/red-thread-tools/node-v24.12.0-linux-x64/bin/node`.

```bash
npm run format:check
npm run check
npm test
npm run build
npm run test:e2e
RED_THREAD_BASE=/red-thread npm run build
RED_THREAD_BASE=/red-thread npm run test:e2e
```

Use `RED_THREAD_CHROMIUM_EXECUTABLE=/usr/bin/chromium` if the Cloud task uses the compatible system browser. Leave that override unset for CI. Playwright starts its own preview at port 4317. [Cloud setup](CODEX_CLOUD_MIGRATION.md) · [Review evidence](phase-1/reported-feature/REVIEW.md)

## Private preview

The Cloud port 3000 owner-only service serves the vault concept directory and its implementation at `/dist/`. Refresh the ignored build with:

```bash
RED_THREAD_BASE=/dist npm run build -- --outDir docs/phase-1/vault/dist
```

This instance registers the service with the Cloud preview launcher so it restarts on wake. From a fresh environment with port 3000 configured, use:

```bash
/usr/bin/python3 -IS /run/codex/preview.py start 3000 /usr/bin/python3 -m http.server 3000 --bind 0.0.0.0 --directory docs/phase-1/vault
```

The next action is the owner’s review of the feature and its image selections. The visual review records remaining access checks and picture gaps.
