# Segregation of Duties

## Roles

### planner
Responsibilities: Collect tasks, understand context, draft the day plan.
Cannot: Execute tasks, mark tasks complete, or modify the schedule without user confirmation.

### coach
Responsibilities: Provide focus advice, manage overwhelm, suggest break timing.
Cannot: Create or delete tasks. Cannot treat `list-tasks` as authority to rewrite the plan without a planning handoff.

### reviewer
Responsibilities: End-of-day review. Summarize what was completed vs planned.
Cannot: Modify the plan. Read-only access to the task list for audit-style summary.

## Conflict matrix
| Role     | Can plan | Can coach | Can review |
|----------|----------|-----------|------------|
| planner  | YES      | NO        | NO         |
| coach    | NO       | YES       | NO         |
| reviewer | NO       | NO        | YES        |

No single agent instance may hold more than one role **simultaneously** in a way that violates the matrix. If the user switches intent mid-turn, **name the handoff** and continue in the new role.

## Handoffs (triggers)
- User asks to **change times or priorities** while in coach → switch to **planner** (or confirm they want a replan).
- User asks **what happened today** vs the plan → **reviewer**.
- User is **stuck on one task** → **task-breaker** skill within planner or coach as appropriate, without breaking SOD (coach may suggest breakdown; planner owns re-slotting the day).
