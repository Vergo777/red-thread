# Project handover

The Red Thread is an independent static editorial project about Manchester United and Scuderia Ferrari. The owner approved the single-page layout after reviewing the Living Tapestry and Red Archive hybrid. The latest Phase 1 pass implements the human-centred feature from base `4e291f3` on `phase-1/historical-vault`. The current gate is Phase 1 owner review. [Status](STATUS.md) · [Single-page decision](decisions/0004-single-page-longform.md) · [Human-centred feature decision](decisions/0006-human-centred-feature.md).

## Architecture and evidence

- `src/pages/index.astro` contains the interwoven, five-act narrative. `src/content/vault.ts` and `src/content/feature.ts` hold close citations, the latter also holding typed editorial wait and leadership data. `src/content/photos.ts` holds the source, licence, dimensions, credits and display crops of locally served photos. The five old archive redirects and inline fragments remain.
- `SameDay.astro` uses the pinned event pair; `BrazilTitles.astro` uses the published 2008 race and standings evidence. `WaitingYears.astro` and `LeadershipYears.astro` present independent cited editorial data. `Tapestry.astro` now renders only the reference table for the ten validated comparison years. [Reporting](phase-1/human-story/SOURCES.md) · [Photography](phase-1/human-story/PHOTOGRAPHY.md).
- Phase 0 validated the pinned results and title fixture at `af51484`. Historic design packages remain in `docs/phase-1/`. Phase 2 ingestion, the wider date explorer and publication are downstream of owner approval.

## Build and verify

Use the exact Node version in `.nvmrc` and the lockfile. Use `bash scripts/bootstrap-cloud.sh` on a fresh checkout. The previous Codex Cloud instance had the pinned Node binary at `/workspace/red-thread-tools/node-v24.12.0-linux-x64/bin/node`.

```bash
npm run format:check
npm run check
npm test
npm run build
npm run test:e2e
RED_THREAD_BASE=/red-thread npm run build
RED_THREAD_BASE=/red-thread npm run test:e2e
```

Use `RED_THREAD_CHROMIUM_EXECUTABLE=/usr/bin/chromium` if the Cloud task uses the compatible system browser. Leave that override unset for CI. Playwright starts its own preview at port 4317. [Cloud setup](CODEX_CLOUD_MIGRATION.md) · [Review evidence](phase-1/human-story/REVIEW.md)

## Private preview

The previous Cloud port 3000 owner-only service serves the vault concept directory and its implementation at `/dist/`. Refresh the ignored build with:

```bash
RED_THREAD_BASE=/dist npm run build -- --outDir docs/phase-1/vault/dist
```

The previous instance registered the service with the Cloud preview launcher so it restarts on wake. From a fresh environment with port 3000 configured, use:

```bash
/usr/bin/python3 -IS /run/codex/preview.py start 3000 /usr/bin/python3 -m http.server 3000 --bind 0.0.0.0 --directory docs/phase-1/vault
```

The next action is the owner’s review of the feature and its image selections. The visual review records remaining access checks and picture gaps.
