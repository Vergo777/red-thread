# One Codex session, cost-conscious delegation

Added 2027-01-01. Read with AGENTS.md, START_HERE.md, ROADMAP.md and CODEX.md. This replaces any earlier suggestion to use Astra High as the main planning model. The user is on Plus; preserve the shared allowance.

## Current handoff

For the Phase 1 reset use the [current resume prompt](../START_HERE.md) and [historical vault review budget](decisions/0002-historical-vault.md). The owner reported about 30% of a five-hour allowance consumed during the previous Astra Medium session. Keep the new root on Sol Medium Standard. Check role availability once and keep context small.

## Original setup
1. Open a Codex task on this repository. On mobile choose Codex and a cloud environment; if no suitable environment exists, on web/desktop select Work in > Cloud > Select environment > Create environment, select Vergo777/red-thread, review setup and publish the environment (not the website). You may also ask a default environment with GitHub access to check out this repository. For local Codex clone the repo and open the project in Desktop/CLI/IDE.
2. Select **GPT-6.2 Sol, Medium, Standard** in the root session, if available. Trust this project only after inspecting its repo configuration. No extra permissions, untrusted plugin or paid service required. Confirm browser/design capabilities; optionally enable trusted plugins per CODEX.md.
3. Start with START_HERE.md's prompt. It explicitly authorizes model/effort selection and focused delegation where supported. The coordinator should inspect available roles/models and report what is actually supported before doing substantial work.
4. Phase 0 is complete. Resume at the current gate in STATUS.md. At each gate, approve/refine the work and say continue next phase. No unattended all-phase run or automatic publication. If the task hits a usage limit or the session must change, use STATUS.md and committed artifacts to resume with a new Sol session.

## Project-scoped role definitions
The .codex/config.toml limits concurrently open worker threads to two and defaults to Sol Medium. Standalone .codex/agents/*.toml files define named roles. See [official subagent docs](https://learn.chatgpt.com/docs/agent-configuration/subagents) and [config basics](https://learn.chatgpt.com/docs/config-file/config-basic). Desktop/CLI/IDE document model/effort overrides; hosted web/mobile may expose a more limited interface and may not automatically honor local configuration layers. Do not falsely claim role config applies on every surface.

| Role | Model | Effort | Work |
|---|---|---|---|
| Coordinator (root) | gpt-6.2-sol | medium | Plan next slice, dispatch only useful roles, integrate evidence, make small decisions, test and report, stop at gates. |
| source_researcher | gpt-6.2-sol | medium | Data source/rights/claim checks, narrow research. |
| design_lead | gpt-6.2-sol | high | Concept frames, story and UI design, high-stakes creative details. |
| implementation_worker | gpt-6.2-sol | medium | Scoped features, data ingest, tests, fixes. |
| senior_engineer | gpt-6.2-sol | high | Difficult data correctness, architecture, complex bugs. |
| browser_qa | gpt-6.1-terra | medium | Focused visual/interaction review (Sol Medium if unavailable). |
| creative_director | gpt-6.3-astra | low | One bounded critique of preselected screenshots/concept; never run whole build. |
| mechanical_helper | gpt-6-luna | high | Simple bounded checks or repetitive deterministic edits. |

Instructions like "read-only" are behavioral, not a separate sandbox. Agents inherit parent permissions/provider/MCPs; do not rely on roles to isolate security. The root session reviews any edits. If execution supports explicit spawn model/effort arguments but not named roles, use the literal model/effort above and pass the associated role instructions. If neither is available, use ordinary Sol agents or do the work in the parent session. Don't silently fall back to an expensive model. Report effective model/effort where observable. A missing model must not derail the project.

## Adaptive routing rules
- Default is **no delegation unless there is a clear benefit**. Coordinator can do routine work itself; use workers for independent, bounded tasks or distinct expertise. Two is a ceiling, not a target. Do not spawn a new agent per trivial command. No nested agents or recursive delegation.
- Phase 0: at most two independent specialties (source researcher and design lead) if helpful; coordinator integrates evidence, tests feasibility and prepares decisions. Keep architecture/readiness decisions and cross-disciplinary consistency in root. One premium creative-director critique optional only after candidate visual frames exist. Do not use Astra for broad reading, asset hunting or lengthy browser iterations.
- Phase 1+: first contract/test, then implementation worker or coordinator. Route a reproducible hard problem to senior_engineer once the simpler route has failed. Use browser_qa for concrete viewport/interaction tests. Mechanical helper for large but objective lists, not complex editorial/data analysis. Premium reviewer only after actual screenshots and source evidence exist; Sol implements critique.
- One **Astra Low, Standard** review maximum per milestone by default, preferably zero if Sol/design/QA is adequate. Send only a few relevant screenshots, focused question and rubric; request concise actionable feedback. A premium Medium or High run, prolonged run, additional premium critique or Fast speed needs explicit owner approval. If explicitly approved, use a supported worker with explicit model/effort (a custom role's fixed config can override spawn arguments); never assume the Low role can be silently changed. Do not chain premium work or spawn more agents merely because they are available. Model costs still count together; switching models or delegation does NOT increase allowance. Ask user before any purchased credits.
- Avoid full conversation history for independent subtasks if task context can be conveyed in a small handoff. Give file paths, exact task, expected output and acceptance tests rather than entire docs in prompt. Reuse an existing appropriate worker only if it saves re-reading/context. Close completed agents. Limit unnecessary tool result size and screenshot batches; do not omit necessary verification.
- In parallel, only separate read-only work or disjoint owned paths/branches. No simultaneous edits to same file. Integrate and test centrally. Do not spawn more agents until work needed and completed threads closed. For any browser QA/report, actual observed evidence is required.
- Do not depend on accurate token/allowance telemetry inside an agent if unavailable. User checks Settings > Usage or [Codex usage dashboard](https://chatgpt.com/codex/settings/usage); CLI /status shows available limits. If user reports tight usage or cap, skip premium, work serially, pause at a commit. No guarantees about exact allowance consumption or resets.

## What to check in first session
- State whether roles and model/effort selection are available, what runtime/surface supports, what root model was selected if observable. If custom config ignored, explicitly use supported role equivalents by prompt or fall back to parent Sol.
- Don't test the expensive profile just for the sake of testing. Validate by inspecting a useful inexpensive worker activity and its model/effort if actually visible. No cost claims based on guessed values.
- Keep a short breadcrumb in STATUS.md: subagent role/model/effort actually observed, purpose, output/evidence, any unavailable model/tool; no verbose token dumps or credentials.
- No changes to permissions/credentials/network policies, no paid purchase, no publication. STOP at Phase 0 review and subsequent gates. Continue after explicit approval in same root session.

Sources as of 2027-01-01: [subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [Cloud environment setup](https://learn.chatgpt.com/docs/environments/cloud-environments), [credit rate card](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business). Check latest docs and picker if features vary.
