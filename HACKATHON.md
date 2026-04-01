# GitAgent Hackathon — submission playbook

Official program: [GitAgent Hackathon (HackCulture)](https://hackculture.io/hackathons/gitagent-hackathon) · Standard: [gitagent](https://github.com/open-gitagent/gitagent)

## Security first (non-negotiable)

- **Never** commit API keys, `.env`, or tokens. Keep secrets only in local `.env` (gitignored).
- If a key was ever pasted into chat, email, or a screenshot, **revoke it in the provider dashboard** and create a new one. Treat it as burned.
- Judges and repo visitors should only see `.env.example` with placeholders.

## What judges can usually see quickly


| Signal                    | Why it matters                                                                 |
| ------------------------- | ------------------------------------------------------------------------------ |
| Valid **GitAgent layout** | `agent.yaml` + `SOUL.md`, skills, tools, clear rules                           |
| **Readable story**        | Problem → agent design → how to run → demo                                     |
| **One sharp demo**        | 60–90 seconds: plan a day → break a task → coach a distraction                 |
| **Portability**           | `gitagent export` or “use as system prompt” works without one vendor           |
| **Originality**           | A clear angle (here: productivity + **segregation of duties** + caps + memory) |


You cannot control others’ entries; you **can** control clarity, completeness, and a crisp demo.

## Submission checklist

- `README.md` has clone + run + export instructions
- `agent.yaml` lists all skills and tools that exist on disk
- `.env.example` has **no** real secrets
- `DUTIES.md` + skills explain **planner / coach / reviewer** clearly
- Optional: short **LICENSE** (MIT is fine if you own the repo)
- Video link or embed path in README or hackathon form (where required)

## Repo quality (this project)

- **Segregation of duties** mapped to real skills and lightweight `agents/*.md`
- **Workflows** for daily planning and task breakdown
- **Memory + knowledge** for cross-session and reference content
- **Examples** of good vs bad outputs for calibration
- **CI** (`.github/workflows/`) checks that required files exist on every push

## After the hackathon

If you open-source the repo, keep iterating on skills from real usage — that’s how agents keep winning attention after the event.