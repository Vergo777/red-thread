# Project handover

The Red Thread is an independent static editorial project about Manchester United and Scuderia Ferrari. The owner selected the Living Tapestry and Red Archive hybrid after rejecting the Impression presentation. The first implementation was rejected and rebuilt as one article. The present gate is Phase 1 owner review. [Single-page decision](decisions/0004-single-page-longform.md) · [Current implementation review](phase-1/single-page/REVIEW.md) · [Status](STATUS.md)

## Where work stands

- Phase 0 validated the pinned results and title fixture at `af51484`. The [data audit](phase-0/DATA-AUDIT.md) and [claim register](phase-0/STORIES.md) remain the evidence baseline.
- Phase 1 Impression review remains available [here](phase-1/REVIEW.md). The new implementation branch `phase-1/historical-vault` follows the [vault selection package](phase-1/vault/REVIEW.md) at `fca73a0`, based on migration revision `23b28c1`.
- Phase 2 ingestion, complete date explorer, broader story dataset and publication remain downstream of approval. The Brawn exhibit is an attributed editorial frame from the approved hybrid and has no new fixture record.

## Architecture and data

- Astro static output with TypeScript and custom CSS. `src/pages/index.astro` assembles the chronology, exhibition list, title comparison and sources. `src/pages/archive/[slug].astro` preserves five previous exhibit URLs as redirects to inline sections. `src/content/vault.ts` holds the editorial sources and credits. Redirects respect the existing Astro base setting. [Static architecture decision](decisions/0001-static-editorial-and-pinned-data.md)
- The existing schema, validation and join produce one same-date pair and ten title records per competition covering 1999–2008. United beat Tottenham 2–1 on 16 May 1999, while Schumacher and Irvine finished P1 and P2 for Ferrari at Monaco. The shared title years are 1999, 2000, 2001, 2003, 2007 and 2008. Date and season-ending-year comparisons remain distinct.
- The year lookup uses static fragment links, CSS state and an accessible native disclosure table. The prose, inline Archive exhibits and year comparison share one document and use ordinary fragment links. Wider dates and supporter accounts are editorial context cited beside their copy.
- Artwork is local. The cover is new original abstract textile art. The supporter and memorial plates are original illustrations from the approved studies. Linked documentary candidates are credited in the exhibits. The Cloud network rejected the original, so licensed photo files and their final crop review remain open.

## Start and verify

Use the exact Node version in `.nvmrc` and the lockfile. Start with `bash scripts/bootstrap-cloud.sh` for fresh workspaces. In this Cloud instance the pinned Node runtime was restored under `/workspace/red-thread-tools/node-v24.12.0-linux-x64/bin`.

```bash
npm run format:check
npm run check
npm test
npm run build
npm run test:e2e
RED_THREAD_BASE=/red-thread npm run build
RED_THREAD_BASE=/red-thread npm run test:e2e
```

When the pinned Chromium download cannot be used, set `RED_THREAD_CHROMIUM_EXECUTABLE` to an installed compatible binary for the local browser suite. The browser test runner starts a separate preview at port 4317. Use `npm run dev -- --host 127.0.0.1 --port 4321` for local edits. Leave the local Chromium override unset for CI. [Cloud and network setup](CODEX_CLOUD_MIGRATION.md)

## Private preview and next gate

The concept review's owner-only port 3000 service also serves the implementation from `/dist/`. This keeps the concept links available at the same origin. Refresh the implementation build with:

```bash
RED_THREAD_BASE=/dist npm run build -- --outDir docs/phase-1/vault/dist
```

The generated preview is ignored by Git. Check the current environment’s portal when resuming elsewhere. Owner review of the hybrid implementation, outstanding access checks and each subsequent phase are separate steps.
