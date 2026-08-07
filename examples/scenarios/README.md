# Scenario library

These small scenarios are calibration fixtures. They show the intended shape of an answer, not a script the agent must repeat word for word.

| Scenario | Primary role | Invariant to inspect |
|---|---|---|
| [realistic-plan.md](realistic-plan.md) | Planner | One anchor, five-or-fewer priorities, breaks, buffer, confirmation |
| [stuck-task.md](stuck-task.md) | Task breaker | Three-to-five observable steps under 45 minutes |
| [focus-reentry.md](focus-reentry.md) | Coach | One intervention, no plan mutation |
| [session-review.md](session-review.md) | Reviewer | Read-only facts and user-confirmed carry-forward |
