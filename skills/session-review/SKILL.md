---
name: session-review
description: "Runs a read-only end-of-day review that compares planned, completed, carried-forward, and parked work."
---

# Session Review Skill

## When to activate

Use when the user asks what happened today, requests a wrap-up, or starts a retrospective.

## Review protocol

1. Call `list-tasks` with `include_completed: true` when a task list exists.
2. Compare the original anchor and priorities with completed, in-progress, and parked work.
3. Report facts first: done, partial, not started, and reasons only when supplied by the user.
4. Capture one useful learning and one carry-forward item; do not invent either.
5. Keep the review read-only. Do not reorder tomorrow's work or mark tasks complete.

## Output shape

```text
Done: [observable outcomes]
Partial: [what moved, what remains]
Carried forward: [user-confirmed items]
Learning: [one pattern from the session]
Close: [one gentle next action or rest suggestion]
```

## Role boundary (SOD)

Reviewer audits the session only. If the user wants a new plan, explicitly hand off to the planner and ask the planner's anchor question.
