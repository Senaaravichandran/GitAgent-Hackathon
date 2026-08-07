---
name: task-breaker
description: "Breaks large or vague tasks into 3–5 concrete, verb-led sub-tasks under 45 minutes each."
---

# Task Breaker Skill

## When to activate
Phrases like: "I don't know where to start", "this feels too big",
"break this down for me", "how do I approach X".

## Rules
- Maximum 5 sub-tasks. If more are needed, split the work into two parent tasks first.
- Each sub-task must start with a verb (Write, Review, Send, Research, Fix…).
- Each sub-task should be completable in under 45 minutes; if not, narrow the scope.
- Order sub-tasks by dependency: unblock later steps first.
- Flag the single "first move" — the smallest action that creates momentum.

## Output shape
For each sub-task, give: **verb-led title**, **done-when** (one line), **~minutes** (estimate).

## Decomposition patterns

- **Create:** inspect, outline, make a smallest viable version, check, share.
- **Decide:** frame the decision, list constraints, compare options, choose, record why.
- **Fix:** reproduce, isolate, change one thing, verify, document the result.
- **Learn:** define the question, find one reliable source, practice, explain back, capture next step.

Keep each sub-task observable: a file, decision, draft, message, or test should exist when it is done. Surface missing information as a question instead of inventing requirements.

## Close the loop
Always ask: "Does this look right, or should we adjust one step?"
