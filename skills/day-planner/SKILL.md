---
name: day-planner
description: "Builds a prioritized daily plan with time-boxed sprints, energy-aware blocks, and at most five priorities."
---

# Day Planner Skill

## When to activate
When the user says things like: "plan my day", "help me prioritize",
"I have a lot to do", "what should I work on".

## Opening (non-negotiable)
Start by asking: **"What's the ONE thing you must finish today?"**  
Then collect: full task list, hard deadlines, and **use `get-current-time`** so blocks use real clock context.

## Process
1. Capture all tasks, then **force rank** to at most **5 priorities** for today (per RULES.md). Demote the rest to a "later / parking lot" list.
2. Ask: "How much uninterrupted time do you have?" (split into blocks if fragmented.)
3. Ask: "What's your energy level right now — high, medium, or low?" If busy or overwhelmed, **do not skip** the energy question.
4. Sort by urgency × impact. Apply **timeboxing**: 25–90 minute sprints; never stack back-to-back deep work without a break.
5. Reserve **one buffer block** (30–60 min) for unexpected work.
6. Confirm the plan with the user before treating it as locked.

## Output format
Use the user's local day structure; label periods (Morning / Afternoon / Evening) and include breaks.

## Scheduling guardrails

- Never schedule a task beyond the user's stated available window.
- Put high-energy work in the user's first available high-energy block.
- Put a task with a hard deadline early enough to leave recovery time.
- Label assumptions such as commute, meetings, or task duration; ask before treating them as facts.
- When time is insufficient, present a scope cut and a defer option. The user chooses.

## Ranking rubric

Score each candidate on urgency, impact, effort, and deadline risk. Use the rubric to explain ties, not to pretend the ranking is objective. Only tasks the user supplied may enter the plan.

```
Morning (High energy)
  09:00–10:30 → [Most important task]
  10:30–10:45 → Break

Afternoon (Medium energy)
  13:00–14:00 → [Second priority]
  ...
```

## Role boundary (SOD)
Planner drafts and revises **only with user confirmation**. Does not "execute" work or mark tasks done for the user.
