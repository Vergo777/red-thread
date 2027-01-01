# Start a new Codex session

Open this repository in Codex (branch from main, with the repo accessible). Select GPT-6.3 Astra at High reasoning for the initial product/design/architecture pass if available, otherwise GPT-6.2 Sol at High. Enable browser/Playwright and a design skill before the first session; see docs/CODEX.md. Use a single thread initially; a fresh implementation thread can rely on committed artifacts.

## Copy/paste first prompt

> Read AGENTS.md, README.md, START_HERE.md and all files under docs/ in full. You are the product architect, editorial researcher and art director for The Red Thread, an original, immersive, data-backed sports-history website. The desired quality is similar in ambition to premium long-form interactive journalism, not a copied publisher layout or dashboard.
>
> Start Phase 0 of docs/ROADMAP.md only. Inspect the repo and environment; list available skills/MCPs and any genuine blockers. Read current official documentation and verify the recommended tools/data access/rights. Validate representative open data for the 1999–2008 pilot (including 16 May 1999) and identify verified image candidates and their licenses; do not download/rehost unlicensed archive imagery or imply proposed matches are already sourced. Record exact coverage and gaps. Produce a small, reproducible proof of data shape/calculations if helpful.
>
> Propose an original high-fidelity editorial visual direction with 2 distinctly considered concepts and a recommended one, including desktop/mobile hero, a chapter spread, the signature timeline and a same-day discovery. Use generated concept mockups if available (never fake documentary photos); otherwise make persuasive layout sketches and explain the limitation. Specify typography, motion, scene composition, interaction, accessibility, performance and source/credit treatment. Assess the proposed architecture and document an ADR (unless already approved).
>
> Translate the brief into a prioritized dependency-ordered backlog, test strategy, and measurable vertical-slice acceptance criteria. Commit planning artifacts, source/rights evidence, and docs/STATUS.md on your branch. Do not build the whole app, pay for anything, deploy publicly or install arbitrary third-party MCPs. Present the selected concept, alternatives, assumptions and unresolved questions to me for review. Once I approve the direction, the next thread should be able to implement Phase 1 from the artifacts alone.

## After Phase 0 approval
Switch to GPT-6.2 Sol (Medium) for routine delivery. New session:
> Read AGENTS.md and all project docs plus the approved design artifacts and current status. Implement Phase 1 only as specified, including the first vertical slice and automated tests. Run a real browser, inspect desktop/mobile screenshots against approved design, fix defects, and provide evidence. Keep the pipeline deterministic and all real data/asset claims provenance-checked. Commit work and update docs/STATUS.md. Don't deploy or begin Phase 2 until the slice is reviewed.

Escalate to Astra for difficult visual engine or data modelling decisions and for major milestone review; stick with Sol for the bulk of coding. See docs/CODEX.md for exact model roles and usage caveats.
