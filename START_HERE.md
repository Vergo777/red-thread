# Resume The Red Thread

Select GPT-6.2 Sol, Medium effort, Standard speed. Open the latest `migration/codex-cloud` checkout in a fresh session.

> Resume The Red Thread on Vergo777/red-thread, branch migration/codex-cloud. Read AGENTS.md, docs/STATUS.md, docs/HANDOVER.md and docs/ORCHESTRATION.md. Follow the historical vault brief in docs/decisions/0002-historical-vault.md. Produce three distinct high-fidelity desktop and mobile concept studies with sourced stories and archival imagery. I authorize the bounded model and effort choices in that brief. Keep Phase 0 closed and preserve the technical baseline. Stop for my selection before implementation, Phase 2 or deployment.

## Historical Phase 0 instructions

The remaining prompts document the original kickoff. The current gate above supersedes them.

For work after inception, use the [current project status](docs/STATUS.md) and [handover](docs/HANDOVER.md). Use the [migration guide](docs/CODEX_CLOUD_MIGRATION.md) when setting up Codex Cloud. The prompt below records the original Phase 0 entry point.

Open this repo in Codex (create/select a cloud environment or local checkout, branch from main). Pick GPT-6.2 Sol Medium, Standard speed as **coordinator**. Enable trusted browser/design capabilities if available. The project includes cost-conscious subagent roles under .codex/agents and defaults under .codex/config.toml. See docs/ORCHESTRATION.md for automatic model/effort routing and hosted fallback. No need to keep changing the root model manually.

### Original first prompt

> You are the cost-conscious coordinating Codex agent for The Red Thread. Read AGENTS.md, README.md, START_HERE.md, and all docs/ including ORCHESTRATION.md. Complete the project phase by phase, keeping this session as the coordinator. Use the project-scoped subagents and their configured model/reasoning effort levels when useful, and I explicitly authorize you to select the named models and efforts from ORCHESTRATION.md for delegated tasks where supported. Start by confirming which named roles/model overrides actually work in this client. If config isn't supported, use direct model/effort selection where exposed or keep work in the root Sol session. Never silently choose an expensive fallback.
>
> Start **Phase 0 only**. Delegate focused independent data/source/rights research to source_researcher and visual concept work to design_lead if helpful; at most two concurrent workers. Use appropriate budget-aware roles thereafter, not a swarm. Keep Astra as a short, low-effort creative reviewer only when selected visual concepts need critique. No premium Medium/High, additional premium runs, Fast speed, credit purchases or indefinite auto-loop without my approval.
>
> Inspect environment, available MCPs/skills and actual blockers. Validate the 1999–2008 pilot data, 16 May 1999 and shared titles, identify licensed image candidates with provenance and designed alternatives. Record coverage, gaps, rights and proof. Develop two original high-fidelity editorial concepts and recommend one, including desktop/mobile hero, a chapter spread, the signature timeline and same-day discovery. It should feel like premium immersive journalism (not a copied publisher interface or a generic dashboard). Use imagegen for design mockups if available, never fake documentary photographs. Record layouts, narrative, motion, typography, accessibility and source/credit treatment.
>
> Assess the proposed architecture, produce ADR, evidence, dependency-ordered backlog, measurable acceptance gates and design artifacts, then commit on the project branch and update docs/STATUS.md. Integrate and verify all subagent output. Do not build the whole app, pay for anything, grant new access or deploy publicly. Stop after presenting Phase 0 evidence and choices for my review. Once I approve direction, continue in this same coordinating session into Phase 1 using the approved artifacts. Stop at every defined review gate.

## After Phase 0 approval
Do not switch the coordinating model; say:
> Approve the selected design direction [or specify changes]. Proceed with Phase 1 only. Use appropriate project roles within budget, implement the first complete vertical slice, run tests and actual browser checks, compare desktop/mobile visual evidence against the approved design, fix defects, and update STATUS.md. Stop at Phase 1 review; no deployment or next phase without approval.

If context or usage requires a new session, reopen the repo with Sol Medium and ask the coordinator to resume from docs/STATUS.md and the next approved gate. The source of truth is the committed project, not chat history. 
