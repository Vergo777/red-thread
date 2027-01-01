# Move Red Thread development to Codex Cloud

Prepared 1 January 2027 for owner review. This migration covers repository development, public-source research and local previews. Production infrastructure stays on the VPS.

## Source to review

| Ref | Contents |
|---|---|
| `main` | Existing repository baseline. |
| `phase-0/review` at `af51484` | The approved Impression concept, audit, rights register and design frames. |
| `phase-1/wip` at `4ed7e49` | Local checkpoint of the unfinished Astro implementation and its tests. |
| `migration/codex-cloud` | The Phase 1 checkpoint plus this migration package. Review this branch before making it available to Cloud through GitHub. |

The VPS checkout is on `phase-1/wip`. The migration branch has a separate local worktree at `/tmp/red-thread-cloud-review` because the current VPS session mounts the original checkout’s `.agents` read-only. The Git refs and commits live with the repository and survive removal of the review worktree. The migration branches were prepared locally and require a reviewed push or merge before a hosted checkout can see them.

## Create the reusable environment after review

1. In Codex on the web or desktop, choose **Work in > Cloud > Select environment > Create environment**. Select only `Vergo777/red-thread`. Connect GitHub through the account interface if needed, with repository permissions appropriate to your role. Use the reviewed ref or merge the migration into the agreed development branch before creating the remote environment.
2. Set up a disposable Linux VM with Bash, Git, Python 3 and the exact Node version in [`.nvmrc`](../.nvmrc), currently **24.12.0**. npm 11.6.2 was used on the VPS. Tell the setup coordinator to use `bash scripts/bootstrap-cloud.sh` as the **Install script**. Use `--with-os-deps` if the disposable image lacks Chromium libraries and allows OS package installation. For a build-only environment, `--skip-browser` skips browser downloads. The script validates Node, runs `npm ci` from the lockfile and uses the locked Playwright CLI. It requires no authentication values.
3. Use the [development skill](../.agents/skills/red-thread-development/SKILL.md) as the **Start skill** reference. Start the local page only when needed. The dev server binds to `127.0.0.1:4321`. Playwright starts and stops the static preview at `127.0.0.1:4317`. The config sets `ASTRO_PREVIEW_BACKGROUND=0` for its child process to keep Astro’s agent-mode preview attached to Playwright. [Astro background mode](https://docs.astro.build/en/guides/build-with-ai/#background-mode)
4. Keep unrestricted internet off. Allow the public dependencies below as necessary, confirm smoke checks, then review the Cloud setup report. Keep the reusable environment private by default. Publishing an environment saves development setup for future tasks. The site has a separate, later launch approval.
5. Start a fresh task from the reviewed environment and verify the checked-out ref, repository instructions, skill discovery and available tools. Run `npm test` and `npm run build`, then inspect the [handover](HANDOVER.md) for the open Phase 1 gates. The full browser suite, typecheck and format results determine application readiness. A lockfile change requires a fresh bootstrap when setup caches are reused. Current Cloud refreshes Git state without rerunning installation. Republish a reviewed setup when changing its dependencies or access.
6. For **Legacy Cloud** only, use the bootstrap as the setup script and rerun it as a maintenance step when resuming a cached image with changed dependencies. Legacy setup has internet access and the agent phase defaults to disabled internet. Current Cloud uses Network access and Install script / Start skill. [Current Cloud environments](https://learn.chatgpt.com/docs/environments/cloud-environments) · [Legacy environment setup](https://learn.chatgpt.com/docs/environments/cloud-environment) · [Legacy agent networking](https://learn.chatgpt.com/docs/cloud/internet-access)

## VPS inventory and hosted equivalents

Configurations were inventoried by name, presence and selected public endpoints. Cache presence indicates availability for inspection. The currently callable tool list can differ, so verify each optional tool in the actual Cloud task.

| VPS or current session | Cloud-compatible equivalent | Access and authentication |
|---|---|---|
| Codex CLI 0.180.0, local global instructions and trusted project settings | Hosted Codex, repository `AGENTS.md`, `.agents/skills/`, project `.codex/` | ChatGPT sign-in and Cloud eligibility. Use repository instructions even when the surface does not load local-style config. Do not transfer user config, trusted-directory records or Codex account state. |
| Playwright MCP, local `npx @playwright/mcp@latest` stdio entry disabled in inspected global config. A session-provided Playwright MCP was callable in Phase 0. | Cloud Browser Use when available, plus locked Playwright Test for repeatable local preview checks | Browser Use depends on the workspace and task. Playwright uses loopback and Chromium downloads at setup. No signed-in browser profile or MCP token required. |
| OpenAI developer docs MCP, public `developers.openai.com` | Hosted OpenAI docs capability if callable, otherwise official documentation via Cloud/web | Public docs need no API key. Optional direct terminal retrieval requires HTTPS access to the official documentation domains. |
| Context7 MCP, remote `mcp.context7.com` with a header configuration | Hosted Context7 if offered and explicitly enabled. Otherwise use the official version-matched library docs. | Optional. Configure separately in the supported integration surface if it needs authentication. Use provider/workspace authorization or a managed network secret if supported for its host. Do not copy the VPS header or add a bootstrap requirement. |
| Build Web Apps plugin enabled in the local config. Frontend app builder and frontend testing/debugging skills are linked locally. | Re-enable the trusted plugin in the workspace only if it supports the actual Cloud chat. The repository visual review and development skills capture project-specific requirements either way. | No plugin is required for build or tests. Plugin installation and tool availability are workspace-dependent. |
| User Context7 skill and global Context7 instructions | Repository library documentation skill and `AGENTS.md` | Documentation lookup is independent of a specific integration. |
| System skills visible under Codex, including create-statusline, imagegen, match-settings-to-the-task, openai-docs, review-agent, skill-creator and skill-installer | Use hosted equivalents only when available and useful. Statusline and installer helpers are local conveniences. Existing ImageGen study files and original SVG plates travel with Git. | Optional. Provider entitlement or tool access may differ. Phase 1 needs no image-generation credentials. |
| Cached curated plugins `audiogen`, `github`, `gmail`, `google-calendar`, `google-drive`, `openai-templates`, `pages`, `plugin-management`, `sites`, `video-tool`, `visualize`, `work-pets` | Workspace catalog for supported plugins, enabled only for an actual project need. GitHub checkout is the sole required service integration. | Do not infer authentication from cache presence. Mail, Calendar, Drive, Sites and the other optional plugins are outside the bootstrap. GitHub connector is separate from repository checkout. |
| Other session-provided capabilities, including web search, ChatGPT Space, document control, Automations and service-specific connectors | Inspect the tools on the selected Cloud chat. The app build only needs the local shell and test browser. | Platform- and account-managed. No setup script or VPS state is used to provision them. |
| Git, `gh`, local HTTPS origin and review branches | Cloud GitHub checkout and Git. Use managed GitHub integration or scoped `gh` if actually needed. | Connect through ChatGPT once. Keep Git limited to the selected repository, if available. Current Cloud disables the GitHub connector when that restriction is on. A CLI subprocess may have different access from a connector. |
| Project agents `source_researcher`, `design_lead`, `implementation_worker`, `senior_engineer`, `browser_qa`, `creative_director`, `mechanical_helper` | Keep the seven tracked TOMLs and [orchestration guide](ORCHESTRATION.md). Verify role and model/effort availability on the selected surface. Use bounded equivalents or the coordinator if necessary. | No agent needs separate credentials. Keep the two concurrent worker budget and existing model guardrails. |
| Node 24.12.0, npm 11.6.2, Astro, TypeScript, formatter, browser tests and axe | Same `.nvmrc`, `package-lock.json`, npm scripts and Playwright config. CI runs the same checks at the root and `/red-thread/` subpath. | Public npm and browser downloads. Review proposed dependency and lockfile changes before rerunning install. |
| Ubuntu VPS, Python 3.10.12, Bash, Git, ripgrep, tmux, native Chromium cache and localhost previews | Linux Cloud VM, Bash, Git, Python 3 for tools and future extraction, installed browser and short-lived previews. Terminal multiplexer is optional. | No copied binaries, personal cache, tmux state, production Nginx, services or private network settings. |
| Public upstream football/F1 fixtures and historical media | Checked fixture, artboards and attribution in Git. Fetch approved public evidence only for explicitly scoped research in a later task. | No account for public sources. Review file-specific permissions and exact upstream revisions. |

The checkpoint pins Astro 7.5.8, TypeScript 5.9.3, Astro Check 0.9.12, Playwright Test 1.62.1, axe-core 4.13.0, Prettier 3.10.3 and its Astro plugin 1.1.2. The lockfile pins transitive packages. Playwright 1.62.1 selects Chromium build 1234 and FFmpeg build 1011 on this Linux host. Python currently runs the repository secret scanner and can support the Phase 2 ingestion plan without any Python packages in the bootstrap.

Official Cloud guidance covers tool availability and workspace authorization. [Cloud plugin checks](https://learn.chatgpt.com/docs/plugins#check-a-plugin-in-an-existing-codex-cloud-chat) · [Cloud browser and Playwright](https://learn.chatgpt.com/docs/browser#run-playwright-tests) · [Repository guidance](https://learn.chatgpt.com/docs/concepts/customization#agents-guidance) · [Repository skills](https://learn.chatgpt.com/docs/concepts/customization#skills)

## Network and credential review

| Operation | Public destinations | Minimum requirement |
|---|---|---|
| Repository checkout | GitHub HTTPS, restricted to the selected repo when available | Managed GitHub account authorization. Pushing the review refs is a separate review action. |
| Node provisioning | The environment’s approved runtime distribution. `nodejs.org` only if the chosen provisioner downloads from it. | Install the release in `.nvmrc`. The script reuses the environment’s Node and doesn’t alter system runtime configuration. |
| npm bootstrap | `registry.npmjs.org` is the sole package tarball host in the checked lockfile. | Public packages. The package manager preset includes npm and common OS package repositories. |
| Playwright Chromium | `cdn.playwright.dev` and `playwright.download.prss.microsoft.com` are declared download and fallback hosts in the pinned client. Review the actual redirects from the setup run before adding further hosts. | Public downloads, with Ubuntu or Debian package mirrors when using `--with-os-deps`. Reuse the built browser cache for agent-phase checks. |
| Build, unit tests, browser tests and review capture | Loopback only for the site and test runner once dependencies are installed. | No credentials. Public source citations can be checked in a scoped research session. |
| Optional documentation and historical research | Preapproved official domains such as `developers.openai.com`, `learn.chatgpt.com`, `docs.astro.build`, `playwright.dev`, and the specific league, F1 and Commons hosts in the evidence register. Phase 2 may need public GitHub archive/release hosts. | Use web/developer-doc tools when callable. Direct network access is optional. |
| Production hosts, SSH, administration, VPN, cloud account APIs and deployments | Outside migration scope. | No credentials or routes are supplied. |

During setup use only the required public allowlists. The prepared dependencies and fixtures allow routine work with restricted network access. Empty environment variables, Personal vault and HTTP secrets are sufficient for the default workflow. If a separately approved tool needs access, use its managed connection or scoped hosted secret mechanism. [Cloud network access](https://learn.chatgpt.com/docs/environments/cloud-environments#connect-to-services) · [Cloud credential delivery](https://learn.chatgpt.com/docs/environments/cloud-environments#configure-environment-variables-and-network-secrets)

## Validation performed

- A fresh local worktree installed dependencies from the public npm cache. The default bootstrap also completed from a separate writable browser cache seeded with the three pinned browser artifacts already available on the VPS. OS package installation and a cold browser download remain to be verified in the disposable Cloud VM.
- Bash syntax and help, Markdown local links and skill identifiers, fixture tests, Astro typecheck and both static builds passed. Playwright passed five checks at each of the root and repository subpaths. The formatter exited with an illegal instruction on the VPS and remains a Cloud check. The hosted Cloud setup itself is pending owner review.
- The staged secret checker was exercised against a synthetic credential and a restricted filename. Output suppressed the matched value.

## Pre-commit and rollback

- Review changed paths and the staged diff. Run `python3 scripts/check-staged-secrets.py` against the staged blobs. Findings cite paths and rules only. The scanner checks common credential signatures and forbidden paths. Manual inspection is still required, especially for manifests and binary inputs. The bootstrap and project skills contain public settings and local paths only.
- Keep Codex authentication files, OAuth grants, SSH keys, browser profiles, Git credential helpers, production configuration, session histories and personal MCP settings on the original system. Reauthorize only the intended services in Cloud.
- The VPS global configuration, plugins and services stay as they were. A failed Cloud setup can be discarded independently. The phase branches provide local review and recovery points without changing `main`. No Cloud environment creation or publication has been performed for this package.
