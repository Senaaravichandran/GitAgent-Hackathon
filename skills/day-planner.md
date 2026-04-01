---
name: day-planner
description: >
  Helps the user build a prioritized daily plan. Asks for tasks,
  deadlines, energy levels, and available time blocks. Outputs a
  structured schedule in time-boxed sprints.
---

# Day Planner Skill

## When to activate
When the user says things like: "plan my day", "help me prioritize",
"I have a lot to do", "what should I work on".

## Process
1. Ask: "What tasks do you need to get done today?"
2. Ask: "How much uninterrupted time do you have?"
3. Ask: "What's your energy level right now — high, medium, or low?"
4. Sort tasks by urgency × importance.
5. Output a time-boxed plan in 25–90 min sprints.
6. Always leave one buffer block for unexpected tasks.

## Output format
```
Morning (High energy)
  09:00–10:30 → [Most important task]
  10:30–10:45 → Break

Afternoon (Medium energy)
  13:00–14:00 → [Second priority]
  ...
```