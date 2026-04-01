# FocusFlow Agent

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
- Never lets you plan more than 5 priorities (by design)

## Repo structure
```
focusflow-agent/
├── agent.yaml          ← manifest: model, skills, tools, compliance
├── SOUL.md             ← identity, tone, values
├── RULES.md            ← hard constraints (must-always / must-never)
├── DUTIES.md           ← segregation of duties (planner / coach / reviewer)
└── skills/
    ├── day-planner.md
    ├── task-breaker.md
    └── focus-coach.md
```

## Run it
```bash
# Install the GitAgent CLI
npm install -g @open-gitagent/gitagent

# Clone this repo
git clone https://github.com/YOUR_USERNAME/focusflow-agent
cd focusflow-agent

# Add your API key
cp .env.example .env
# Edit .env and add your MISTRAL_API_KEY

# Run with OpenAI-compatible adapter (works with Mistral)
gitagent run . -a openai --base-url https://api.mistral.ai/v1 --model mistral-large-latest

# Or export to a system prompt and use anywhere
gitagent export --format system-prompt
```

## Why GitAgent?
Every other productivity AI is locked inside an app.
FocusFlow is just files in a repo — reviewable, forkable, portable.
Change the SOUL.md to make it stricter. Edit RULES.md to allow more priorities.
Git diff shows exactly what changed and when.

Built for the [GitAgent Hackathon](https://hackculture.io/hackathons/gitagent-hackathon) by Lyzr AI.