# Agent instructions — The Red Thread

## Mission
Build an independent, visually exceptional editorial website about Manchester United and Scuderia Ferrari. Preserve the dual identity: historical storytelling backed by verifiable evidence and an exploratory data engine. The defining outcome is an emotionally resonant, beautifully designed experience that uncovers meaningful cross-sport connections.

## Read before implementation
- README.md, docs/PRODUCT.md, docs/DESIGN.md, docs/DATA.md, docs/ARCHITECTURE.md, docs/ROADMAP.md, docs/SEED_STORIES.md, docs/CODEX.md, docs/ORCHESTRATION.md, START_HERE.md.
- Check existing code, git status, issue/PR context, current phase and decisions before changing anything.
- Written plans are proposals where marked. Record changes in docs/decisions/ and update docs/STATUS.md. Do not silently substitute a generic UI or change the project's focus.
- Source facts, reuse rights, and factual uncertainty must be visible. Editorial and computed connections are separate types; coincidence is not causation. Never invent statistics, headlines, photos, quotes, dates or citations. Never present mock data as factual.

## Working rules
- Keep the site unofficial; don't imitate a proprietary newspaper or sports site exactly, use protected logos without permission, or use unlicensed archival images. No synthetic image passed off as archive evidence. Prefer licensed authentic photos; credit each asset and source.
- Prioritize an excellent narrow vertical slice over a large generic MVP. Ship in reviewable increments. Maintain typed contracts, deterministic fixtures, simple dependencies and reproducible builds. No unnecessary AI runtime, database service, graph DB, login, telemetry or paid service.
- Preserve mobile usability and accessibility. Native scrolling, keyboard access, reduced motion, meaningful headings, alternatives to interactive graphics and source details. No scroll hijacking, unlabelled chart encodings, hover-only actions or endless cards.
- Use the available browser/Playwright to actually run and inspect changes at 390px mobile and 1440px desktop; add tablet and reduced-motion checks. Capture screenshots and compare against selected concept frames, then correct defects. Don't claim a visual pass from code review alone.
- Use the latest official library documentation or approved docs MCP for APIs and breaking changes. Don't install untrusted skills or grant tools access without approval. Use pinned deps/lockfile, least privilege and environment variables for secrets. Do not request or commit secrets to the repo.
- Use tests for parsing, entity resolution, calculations, data quality, accessibility, representative browser interactions, responsive layout and links. Before declaring done, run the documented checks and disclose unavailable checks/reasons. Set up commands in Phase 1 and keep them stable.
- Don't publish the website, pay for services, change repository visibility, enable integrations with broader permissions or add paid APIs without the owner's approval. Keep the public repo clean of credentials/private material.
- Prefer small commits/branches and clear PRs. At each milestone leave docs/STATUS.md with what shipped, decisions, known defects, actual check results, next task and evidence links. Never fake progress.

## Definition of done for any task
Requirements met, data/asset provenance respected, tests pass or exceptions documented, relevant visual state observed in browser, accessibility and responsiveness checked, no surprise dependency/infra decisions, handoff and status updated.

## Cost-aware delegation
Follow docs/ORCHESTRATION.md and the project .codex/ role profiles. Use Sol Medium coordinator, delegate only bounded tasks with clear benefit, maximum two concurrent workers, no nested agents. User explicitly authorizes role selection in the start prompt; verify actual runtime support. Astra Low is a short optional milestone critique, maximum one per milestone; premium Medium/High, more premium runs, Fast speed and purchases require user approval. Do not give an unlimited team the whole repo. All agents share the allowance; integrate and verify evidence, record actual model/effort where observable, stop at review gates.

## Current gate — Phase 1 creative reset
The owner rejected the Impression implementation. Phase 0 is complete. For concept work read docs/STATUS.md, docs/HANDOVER.md, docs/ORCHESTRATION.md and [the historical vault brief](docs/decisions/0002-historical-vault.md). Consult other evidence selectively. Keep studies separate from the application and preserve fixtures, validation, tests and infrastructure. Stop for owner selection before any implementation. This gate supersedes earlier kickoff prompts and Impression-specific visual acceptance instructions. Use the existing visual review checks against the new studies.

## Portable development and documentation
- Read [docs/HANDOVER.md](docs/HANDOVER.md) and [docs/STATUS.md](docs/STATUS.md) before resuming a cloud or VPS task. Use the exact Node from `.nvmrc` and the lockfile. The repository skills in `.agents/skills/` cover development, visual review and library documentation.
- For a library, SDK, CLI, framework or cloud service question, use Context7 when callable. Resolve the library ID unless the user supplied it, then query the selected version and one concept at a time. If unavailable, verify the behavior in official version-matched docs. Skip this lookup for library-independent code work. See [the library documentation skill](.agents/skills/red-thread-library-docs/SKILL.md).
- The [Codex Cloud migration guide](docs/CODEX_CLOUD_MIGRATION.md) is the setup reference. Start with the regular GitHub checkout and bootstrap. Keep production hosts, VPNs, deployment credentials, personal tool configuration and account authentication outside the development workspace. Treat installed local tools and Cloud tool access as separate.
- Before committing migration changes, inspect the complete staged file list and diff, then run `python3 scripts/check-staged-secrets.py`. Never commit authentication files or credentials, regardless of scanner results.
