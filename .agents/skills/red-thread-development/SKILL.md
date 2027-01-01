---
name: red-thread-development
description: Bootstrap, start, validate, or resume The Red Thread in a local or Codex Cloud development checkout.
---

Read [project status](../../../docs/STATUS.md) and the current phase gate before editing. Use the repository root for the commands below. The [handover](../../../docs/HANDOVER.md) records the outstanding Phase 1 checks.

1. Use the exact Node version in `.nvmrc`. Run `bash scripts/bootstrap-cloud.sh` to install the lockfile and Chromium. On a disposable Linux cloud VM without Chromium libraries, use `--with-os-deps` during environment setup. Use `--skip-browser` for a build-only task.
2. For interactive work, run `npm run dev -- --host 127.0.0.1 --port 4321`. Confirm the page title and HTTP 200 at `http://127.0.0.1:4321/`. For end-to-end tests, build first and let Playwright manage the static preview on port 4317.
3. Run `npm run format:check`, `npm run check`, `npm test`, `npm run build`, and `npm run test:e2e`. Verify subpath handling by rebuilding and rerunning the browser tests with `RED_THREAD_BASE=/red-thread` on both commands. Log actual results and explain blocked checks.
4. Keep public editorial evidence local, use pinned data sources, and preserve distinct date and comparison-year semantics. Record approved decisions and update project status at the phase gate. Check staged migration files with `python3 scripts/check-staged-secrets.py` plus a manual diff review.
5. Keep environment setup limited to development. Cloud and VPS tasks use local previews. Repository publication, host configuration, production access and deployments require separate authorization.
