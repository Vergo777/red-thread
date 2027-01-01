# Project status

**1 January 2027 — Phase 1 in progress. Codex Cloud migration prepared for review.**

## Completed

- Phase 0 validated the pinned OpenFootball and F1DB pilot, the 16 May 1999 results, the six shared title years and six story seeds. The owner approved **Impression**. [Phase 0 review and screenshots](phase-0/REVIEW.md) · [Pilot data and coverage](phase-0/DATA-AUDIT.md)
- Preserved the first static Astro implementation, verified data fixture, title chart and evidence anchors, local fonts and illustrations, browser tests and CI definition as `phase-1/wip` at `4ed7e49`.
- Prepared the reusable Cloud setup, development and review skills, staged-file secret check, and migration guidance on `migration/codex-cloud`. [Migration guide](CODEX_CLOUD_MIGRATION.md) · [Project handover](HANDOVER.md)

## Observed checks and open work

- Phase 0 concept inspection passed the documented Chromium viewport and interaction checks. The migration worktree passed the fixture tests, Astro typecheck and both builds. All five Playwright checks passed at both `/` and `/red-thread/`. Phase 1 visual and accessibility sign-off remains pending.
- The migration branch fixes the WIP axe typing diagnostic and forces preview to stay attached to Playwright. The formatter exited with an illegal instruction on the VPS. Resume with these checks, finish art/media review and capture implementation evidence. [Outstanding work and reproduction](HANDOVER.md#known-issues-and-next-work)
- Cloud needs a reviewed ref reachable on GitHub and a new-task smoke check. The default build and tests need no private integrations or production configuration.

## Next gate

Review the migration branch. Once the reviewed ref is available in the reusable Cloud environment, continue the existing Phase 1 work under the approved art direction. Stop at the Phase 1 gate. Publication and production infrastructure changes are outside this migration.
