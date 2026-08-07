# FocusFlow

FocusFlow is a git-native productivity agent for planning a realistic day, breaking down difficult work, recovering attention, and reviewing outcomes. Its identity, rules, skills, tools, workflows, memory policy, examples, and quality gates live in plain files that can be reviewed, forked, and adapted.

It is built for the GitAgent standard and is designed to run with any compatible host or LLM adapter.

## Why FocusFlow exists

Most productivity assistants mix planning, coaching, and judging progress in one opaque conversation. FocusFlow separates those jobs:

- **Planner** drafts a day plan and changes it only after confirmation.
- **Task breaker** turns one vague task into three to five observable moves.
- **Coach** helps with distraction, overwhelm, procrastination, and energy without changing the plan.
- **Reviewer** gives a read-only comparison of planned versus completed work.

The result is a smaller surface area, explicit tradeoffs, and a version history for the agent itself.

## Core guarantees

- Starts planning with: **"What's the ONE thing you must finish today?"**
- Plans no more than five daily priorities.
- Uses 25-to-90 minute sprints, breaks, and one buffer block.
- Keeps task breakdowns to three-to-five verb-led steps under 45 minutes each.
- Uses the real clock before proposing same-day times.
- Asks before changing a confirmed time, scope, or priority.
- Never invents a user's task list or silently marks work complete.
- Protects role boundaries and keeps memory optional, minimal, and privacy-aware.

## Quick start

```bash
git clone https://github.com/Senaaravichandran/GitAgent-Hackathon.git
cd GitAgent-Hackathon
```

Validate the repository and export the portable system prompt without an API key:

```bash
npx @shreyaskapale/gitagent@latest validate .
npx @shreyaskapale/gitagent@latest export --format system-prompt -o focusflow-system-prompt.txt
npx @shreyaskapale/gitagent@latest run -d . -a prompt -p "Plan my day."
```

For a hosted model adapter, copy `.env.example` to `.env`, add a provider key locally, and run the adapter command supported by your GitAgent host. Never commit `.env` or a real key.

## Local verification

Windows:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify.ps1
```

macOS/Linux:

```bash
bash scripts/verify.sh
```

The checks verify the required file inventory, manifest wiring, skill frontmatter, role and safety invariants, memory size, obvious secret patterns, GitAgent validation, and system-prompt export.

## A 90-second demo

Open [`examples/demo-script.md`](examples/demo-script.md). It contains four prompts and the exact signals to look for: planning, task breaking, focus recovery, and read-only review. The scenario fixtures in [`examples/scenarios/`](examples/scenarios/) make the expected behavior concrete without requiring a live model.

## How the agent works

```text
User intent
    |
    +--> planner --------> daily-planning workflow ----> draft + confirmation
    |
    +--> stuck task ------> task-breaker workflow ------> first move + confirmation
    |
    +--> distraction -----> focus-reentry workflow ----> one small re-entry action
    |
    +--> review request --> session-review workflow ---> facts + carry-forward candidates
```

The `get-current-time`, `list-tasks`, and `get-session-context` tools are read-only. The agent can reason from them, but it cannot use them as permission to rewrite a plan.

## Repository map

| Path | Purpose |
|---|---|
| `agent.yaml` | GitAgent manifest, model preferences, skills, tools, runtime, delegation, and metadata |
| `SOUL.md` | Identity, voice, values, and quality bar |
| `RULES.md` | Hard constraints and edge-case behavior |
| `DUTIES.md` | Planner/coach/reviewer segregation of duties |
| `AGENTS.md` | Fallback load order and host-independent runtime instructions |
| `skills/` | Detailed activation rules, response formats, and role boundaries |
| `agents/` | Lightweight role prompts and handoff contracts |
| `tools/` | Read-only tool contracts and schemas |
| `workflows/` | Ordered flows with dependencies and expected outputs |
| `memory/` | Optional working memory and retention policy |
| `knowledge/` | Reference material for breaks, planning, and privacy |
| `examples/` | Demo script, good/bad calibration, and scenario fixtures |
| `scripts/` | Cross-platform contract checks, validation, and prompt export |
| `.github/` | CI quality gates, pull request template, and bug template |
| `SECURITY.md` | Secret handling, privacy boundaries, and reporting guidance |
| `docs/PROJECT_GUIDE.md` | Full file-by-file architecture and extension guide |

## Customization

1. Read `SOUL.md`, `RULES.md`, and `DUTIES.md` first.
2. Adjust voice in `SOUL.md`.
3. Adjust non-negotiable behavior in `RULES.md`.
4. Extend a skill only when its role boundary remains clear.
5. Add a scenario for any behavior change.
6. Keep every new skill and tool listed in `agent.yaml`.
7. Run the contract checker and GitAgent validator before committing.

Do not turn memory into a task database or add sensitive personal data. See [`knowledge/privacy-and-boundaries.md`](knowledge/privacy-and-boundaries.md).

## Project status

Current manifest version: **1.2.0**. The milestone history is recorded in [`CHANGELOG.md`](CHANGELOG.md). The hackathon submission flow is in [`HACKATHON.md`](HACKATHON.md).

## License

FocusFlow is released under the [MIT License](LICENSE).
