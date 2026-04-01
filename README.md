# FocusFlow Agent

**Repository:** [github.com/Senaaravichandran/GitAgent-Hackathon](https://github.com/Senaaravichandran/GitAgent-Hackathon)

> A git-native productivity agent built on the [GitAgent](https://github.com/open-gitagent/gitagent) open standard.  
> Define once. Run anywhere.

## The problem

Your productivity tools are scattered. Your AI assistant is locked inside one platform.  
When you switch tools, you rewrite everything from scratch.

FocusFlow lives in a Git repo. Its identity, rules, and skills are version-controlled plain text.  
Fork it, customize it, run it on any LLM — without touching the logic.

## What it does

- Builds a prioritized, time-boxed daily plan based on your energy and deadlines
- Breaks overwhelming tasks into 3–5 concrete sub-tasks
- Coaches you through distraction, procrastination, and mid-day crashes
- Never lets you plan more than five priorities (by design)
- Separates **planner / coach / reviewer** duties (see [`DUTIES.md`](DUTIES.md))

## Repo structure (GitAgent v0.1.0)

```
GitAgent-Hackathon/
├── agent.yaml              # Manifest: spec, model, skills, tools, runtime
├── SOUL.md                 # Identity, tone, values
├── RULES.md                # Hard constraints (must-always / must-never)
├── DUTIES.md               # Segregation of duties (planner / coach / reviewer)
├── AGENTS.md               # Fallback instructions for hosts without skill loading
├── HACKATHON.md            # Demo script + submission checklist
├── skills/
│   ├── day-planner/SKILL.md
│   ├── task-breaker/SKILL.md
│   └── focus-coach/SKILL.md
├── tools/
│   ├── get-current-time.yaml
│   └── list-tasks.yaml
├── workflows/              # YAML flows (daily planning, breakdown)
├── hooks/                  # hooks.yaml + scripts + bootstrap / teardown notes
├── knowledge/              # Reference docs + index.yaml
├── memory/                 # MEMORY.md + memory.yaml (runtime state)
├── agents/                 # Lightweight role sub-agents (planner, coach, reviewer)
├── examples/               # Good vs bad calibration snippets
├── scripts/                # Local verify script (Windows)
└── .github/workflows/      # CI: file checks + gitagent validate
```

## Clone and run

```bash
git clone https://github.com/Senaaravichandran/GitAgent-Hackathon.git
cd GitAgent-Hackathon
```

### Validate and export (no API key)

Uses [`@shreyaskapale/gitagent`](https://www.npmjs.com/package/@shreyaskapale/gitagent) (recommended; `validate` / `export` work reliably):

```bash
npx @shreyaskapale/gitagent@latest validate .
npx @shreyaskapale/gitagent@latest export --format system-prompt -o focusflow-system-prompt.txt
```

Preview the bundled system prompt without calling a model:

```bash
npx @shreyaskapale/gitagent@latest run -d . -a prompt -p "Plan my day."
```

### Run with an LLM (needs API key)

```bash
cp .env.example .env
# Set MISTRAL_API_KEY in .env

npx @shreyaskapale/gitagent@latest run -d . -a openai --base-url https://api.mistral.ai/v1 --model mistral-large-latest -p "Plan my day"
```

**Windows:** `skills/**/SKILL.md` must use **LF** line endings so the validator’s frontmatter regex matches — see [`.gitattributes`](.gitattributes).

**Local smoke test (Windows):** `powershell -ExecutionPolicy Bypass -File scripts/verify.ps1`

## Why GitAgent?

Every other productivity AI is locked inside an app.  
FocusFlow is just files in a repo — reviewable, forkable, portable.  
Change `SOUL.md` to tighten tone. Edit `RULES.md` to adjust boundaries.  
`git diff` shows exactly what changed and when.

## Hackathon

Submission playbook and demo outline: **[`HACKATHON.md`](HACKATHON.md)**  
Event: [GitAgent Hackathon (HackCulture)](https://hackculture.io/hackathons/gitagent-hackathon)

CI runs on push: required paths + `gitagent validate` (see `.github/workflows/agent-structure.yml`).

---

Built for the GitAgent Hackathon (Lyzr AI / GitAgent community).
