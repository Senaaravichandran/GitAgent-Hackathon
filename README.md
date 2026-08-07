<div align="center">

# FocusFlow

### The git-native productivity agent that turns scattered work into one clear next move.

Plan deliberately. Work in focused sprints. Recover without guilt. Review honestly.

<p>
  <img src="https://img.shields.io/badge/GitAgent-1.2.0-6d5dfc?style=for-the-badge" alt="GitAgent version">
  <img src="https://img.shields.io/badge/Validation-passing-20c997?style=for-the-badge" alt="Validation passing">
  <img src="https://img.shields.io/badge/Memory-privacy--aware-ffb703?style=for-the-badge" alt="Privacy-aware memory">
  <img src="https://img.shields.io/badge/License-MIT-111827?style=for-the-badge" alt="MIT License">
</p>

<p>
  <a href="#-why-focusflow">Why FocusFlow</a> ·
  <a href="#-how-it-works">How it works</a> ·
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-project-map">Project map</a> ·
  <a href="#-demo">Demo</a>
</p>

</div>

---

## What is FocusFlow?

FocusFlow is a portable productivity agent built entirely from version-controlled text. It is not a task database, a noisy notification system, or a motivational chatbot. It is a structured thinking partner that helps a person decide what matters, define the next physical action, protect their attention, and close the loop.

The agent's identity, behavior rules, role boundaries, skills, tools, workflows, memory policy, examples, and quality gates all live in this repository. That makes the behavior:

- **Reviewable** — every important instruction is visible in a normal diff.
- **Portable** — export the system prompt and use it with a compatible GitAgent host or LLM adapter.
- **Forkable** — customize the voice, rules, and workflows without rebuilding an app.
- **Safe by design** — planning changes require confirmation and memory has explicit privacy boundaries.
- **Demo-ready** — scenarios and a 90-second walkthrough show the intended behavior without an API key.

## The core idea

> A good day is not about doing more. It is about finishing the right thing in a sustainable order.

| Constraint | What it protects |
|---|---|
| One anchor | A clear definition of a successful day |
| Five-priority cap | Realistic capacity and visible tradeoffs |
| One role at a time | Separation between planning, coaching, and review |
| Confirmation before change | User control over time, scope, and priorities |

## Why this is different

Most productivity assistants blur together planning, execution, coaching, and judgment. FocusFlow separates them with a lightweight segregation-of-duties model:

```text
                         +----------------+
                         |  USER CONTEXT  |
                         +--------+-------+
                                  |
              +-------------------+-------------------+
              |                   |                   |
              v                   v                   v
       +-------------+     +-------------+     +-------------+
       |   PLANNER   |     |    COACH    |     |  REVIEWER   |
       | draft + ask |     | focus only  |     | audit only  |
       +------+------+     +------+------+     +------+------+
              |                   |                   |
              v                   v                   v
       timeboxed plan       one small move       facts + learning
       + confirmation       no plan mutation     no plan mutation
```

## What FocusFlow can do

### Plan a realistic day

- Opens with: **"What's the ONE thing you must finish today?"**
- Uses the real local clock before proposing same-day times.
- Ranks user-provided work by urgency, impact, effort, and deadline risk.
- Plans no more than five priorities.
- Uses 25-to-90 minute sprints, breaks, and one 30-to-60 minute buffer.
- Parks excess work instead of pretending the calendar has infinite capacity.
- Presents a draft and waits for confirmation before treating it as locked.

### Break down a stuck task

- Produces three-to-five steps maximum.
- Starts every step with a clear verb.
- Keeps every step under 45 minutes.
- Adds a concrete **done-when** condition.
- Orders steps by dependency.
- Names one smallest first move that creates momentum.

### Coach through friction

- Handles distraction, overwhelm, procrastination, and energy crashes.
- Asks one short diagnostic question.
- Offers one intervention at a time.
- Uses tiny re-entry sprints instead of guilt or hustle language.
- Recommends a real break after roughly 90 minutes of sustained deep work.
- Never silently adds tasks or rewrites the plan.

### Review the session

- Compares the anchor and priorities with observed outcomes.
- Separates done, partial, not started, and parked work.
- Records learning only when it is grounded in the session.
- Offers carry-forward items as candidates, not commands.
- Stays read-only until the user explicitly begins a new planning handoff.

## How it works

```text
User intent
    |
    +--> "Plan my day"
    |       |
    |       +--> anchor -> current time -> tasks/deadlines/energy
    |                              -> priorities -> schedule -> confirmation
    |
    +--> "This task is too big"
    |       |
    |       +--> first move -> 3-5 observable steps -> sanity check
    |                                                   -> planner handoff
    |
    +--> "I cannot focus"
    |       |
    |       +--> name state -> one diagnostic -> 5-minute re-entry
    |                                                   -> check back
    |
    +--> "What did I get done?"
            |
            +--> load context -> compare facts -> review summary
                                                -> optional carry-forward
```

Every path is declarative. Skills explain behavior, tools define data contracts, workflows define order, and Git history records how the agent evolved.

## Quick start

### Clone

```bash
git clone https://github.com/Senaaravichandran/GitAgent-Hackathon.git
cd GitAgent-Hack
```

### Validate without an API key

```bash
npx @shreyaskapale/gitagent@latest validate .
npx @shreyaskapale/gitagent@latest export --format system-prompt -o focusflow-system-prompt.txt
npx @shreyaskapale/gitagent@latest run -d . -a prompt -p "Plan my day."
```

### Run local quality gates

Windows PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify.ps1
```

macOS/Linux:

```bash
bash scripts/verify.sh
```

The verification flow checks required files, manifest wiring, skill frontmatter, role invariants, memory size, obvious secret patterns, official GitAgent validation, and system-prompt export.

### Run with an LLM adapter

```bash
copy .env.example .env
# macOS/Linux: cp .env.example .env
```

Set the provider key only in the local `.env`, then use the adapter supported by your GitAgent installation. Example for a Mistral-compatible endpoint:

```bash
npx @shreyaskapale/gitagent@latest run -d . -a openai --base-url https://api.mistral.ai/v1 --model mistral-large-latest -p "Plan my day"
```

Never commit `.env`, API keys, tokens, cookies, or private prompts.

## Demo

The complete walkthrough is in [`examples/demo-script.md`](examples/demo-script.md). It is designed to fit in about 90 seconds and needs no API key.

### Plan a day

```text
Plan my day. I must finish the launch checklist. I also have a design review, inbox cleanup, a workout, and a research note. I have 5 hours, medium energy, and a hard meeting at 15:00.
```

Look for the anchor question, a maximum of five priorities, realistic breaks, a buffer, and a draft that asks for confirmation.

### Break a stuck task

```text
I need to prepare a customer interview but I do not know where to start. Break it down.
```

Look for three-to-five verb-led steps, done-when criteria, estimates under 45 minutes, and one first move.

### Recover focus

```text
I have been scrolling for 20 minutes and feel overwhelmed.
```

Look for one diagnostic question and one small re-entry action — not a new task list.

### Review

```text
What did I get done today?
```

Look for a read-only comparison of planned, completed, partial, and parked work.

More calibration fixtures live in [`examples/scenarios/`](examples/scenarios/), including failure signals for each mode.

## Project map

```text
.
├── agent.yaml                       # GitAgent manifest and runtime contract
├── SOUL.md                          # identity, voice, values
├── RULES.md                         # hard constraints and edge cases
├── DUTIES.md                        # planner / coach / reviewer boundaries
├── AGENTS.md                        # host-independent fallback instructions
├── HACKATHON.md                     # submission story and checklist
├── LICENSE                          # MIT license
├── SECURITY.md                      # secrets and privacy guidance
├── CONTRIBUTING.md                  # contributor workflow
├── CHANGELOG.md                     # eight milestone upgrade history
├── skills/                          # planner, breaker, coach, reviewer skills
├── agents/                          # lightweight role prompts and handoffs
├── tools/                           # read-only tool schemas
├── workflows/                       # ordered behavior flows
├── memory/                          # optional memory and retention policy
├── knowledge/                       # focus, planning, and privacy references
├── examples/                        # demos, good/bad outputs, scenarios
├── scripts/                         # contract tests and verification entrypoints
├── hooks/                           # session bootstrap and teardown rules
├── docs/PROJECT_GUIDE.md            # full architecture and extension guide
└── .github/                         # CI, PR template, and issue template
```

### Important files

| Path | Purpose |
|---|---|
| `agent.yaml` | Agent name, model preferences, skills, tools, runtime, delegation, and metadata |
| `SOUL.md` | Identity, voice, values, and quality bar |
| `RULES.md` | Hard constraints and edge-case behavior |
| `DUTIES.md` | Planner/coach/reviewer segregation of duties |
| `skills/` | Activation rules, processes, output shapes, and boundaries |
| `agents/` | Role prompts and handoff contracts |
| `tools/` | Input/output schemas and read-only annotations |
| `workflows/` | Ordered steps, dependencies, skills, and outputs |
| `memory/` | Optional working memory and retention policy |
| `knowledge/` | Reference docs for breaks, planning, and privacy |
| `examples/` | Demo, calibration, and failure-signal fixtures |
| `scripts/` | Cross-platform contract checks and prompt export |
| `.github/` | CI quality gates and contribution templates |

## Runtime contract

### Manifest defaults

Current release: **1.2.0**.

| Setting | Value |
|---|---|
| Preferred model | `mistral-large-latest` |
| Fallbacks | Claude Sonnet 4.5, GPT-4o |
| Temperature | `0.4` |
| Max output tokens | `8192` |
| Max turns | `40` |
| Timeout | `180` seconds |
| Delegation | Explicit |

### Load order

1. Read `SOUL.md` for identity and tone.
2. Read `RULES.md` for non-negotiable constraints.
3. Read `DUTIES.md` and choose one role.
4. Activate the matching skill.
5. Use read-only tools when real context is required.
6. Follow the matching workflow.
7. Use memory only when relevant and within its privacy policy.

## Role contracts

### Planner

Owns the anchor question, priority cap, timeboxing, buffer, and confirmation. It may draft or revise a plan only with user approval. It hands distraction to the coach and retrospective requests to the reviewer.

### Task breaker

Owns decomposition of one heavy or unclear item. It produces at most five observable steps, each under 45 minutes, with done-when criteria and a first move. It does not create a daily plan.

### Coach

Owns the immediate response to distraction, overwhelm, procrastination, and energy crashes. It asks one diagnostic question, offers one small intervention, and preserves the existing plan. Schedule changes go to the planner.

### Reviewer

Owns a read-only comparison of anchor, priorities, and outcomes. It does not mark tasks done, reorder tomorrow, or invent reasons. A new plan requires a fresh planner handoff.

## Tools

All current tools are read-only. A read call provides context; it is never permission to mutate state.

| Tool | Inputs | Returns |
|---|---|---|
| `get-current-time` | Optional IANA timezone | UTC/local ISO timestamps and weekday |
| `list-tasks` | Optional `include_completed` | Session tasks with title, status, and notes |
| `get-session-context` | Optional `include_history` | Anchor, priorities, locked blocks, last break, local date |

## Workflows

| Workflow | Sequence | Completion output |
|---|---|---|
| `daily-planning` | Anchor → time → collect → schedule → coach handoff | Draft plan awaiting confirmation |
| `break-down-stuck-task` | Decompose → sanity check → planner handoff | Confirmed first move and subtasks |
| `focus-reentry` | Name state → choose re-entry → check back | One small next action |
| `session-review` | Load context → compare → close | Read-only review summary |

## Memory and privacy

Memory is optional continuity, not a personal dossier. FocusFlow may remember user-confirmed anchors, priorities, deadlines, constraints, carry-forward notes, and explicit preferences.

It must not remember passwords, API keys, tokens, cookies, payment information, sensitive health or identity details, private information about another person, raw conversation transcripts, or speculative labels.

Working memory stays under 200 lines. New preferences and sensitive-looking content require confirmation. Deletion requests are immediate. See [`SECURITY.md`](SECURITY.md) and [`knowledge/privacy-and-boundaries.md`](knowledge/privacy-and-boundaries.md).

## Quality gates

The dependency-free contract checker verifies required files, skill frontmatter, manifest wiring, role separation, the five-priority cap, memory limits, deletion policy, and obvious private-key/AWS-key patterns.

The official GitAgent CLI then validates the manifest and exports the assembled system prompt. `.github/workflows/agent-structure.yml` runs these checks on pushes, pull requests, and manual dispatch, then uploads the exported prompt as an artifact.

## Customize it

1. Change tone and values in `SOUL.md`.
2. Change non-negotiable behavior in `RULES.md`.
3. Preserve role boundaries in `DUTIES.md`.
4. Update the relevant skill and add a scenario for behavior changes.
5. Add every new skill or tool to `agent.yaml`.
6. Extend `scripts/check-contract.mjs` with the new invariant.
7. Run both platform verification scripts.

To add a skill, include frontmatter, activation phrases, process rules, output shape, role boundary, and failure signals. To add a tool, define input/output schemas, read/write annotations, confirmation requirements, and privacy impact. Default new tools to read-only.

## Repository history

This project was upgraded through eight separate pushes so every improvement is reviewable:

1. Baseline and manifest hardening.
2. Role behavior depth.
3. Workflows, tools, and handoffs.
4. Privacy-aware memory and safety.
5. Demo and calibration scenarios.
6. Cross-platform contract tests.
7. CI and contributor quality gates.
8. Complete project documentation.

See [`CHANGELOG.md`](CHANGELOG.md) for commit-level detail.

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening a pull request. Behavior changes should include a scenario, preserve confirmation and role boundaries, pass local checks, and contain no secrets or unapproved memory content.

## Hackathon materials

- [`HACKATHON.md`](HACKATHON.md) — submission story and checklist.
- [`examples/demo-script.md`](examples/demo-script.md) — 90-second demo.
- [`docs/PROJECT_GUIDE.md`](docs/PROJECT_GUIDE.md) — full architecture and extension reference.

## License

FocusFlow is released under the [MIT License](LICENSE).

<div align="center">

Built for the GitAgent Hackathon.

</div>
