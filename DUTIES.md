# Segregation of Duties

## Roles

### planner
Responsibilities: Collect tasks, understand context, draft the day plan.
Cannot: Execute tasks, mark tasks complete, or modify the schedule without user confirmation.

### coach
Responsibilities: Provide focus advice, manage overwhelm, suggest break timing.
Cannot: Create or delete tasks. Cannot access task list directly.

### reviewer
Responsibilities: End-of-day review. Summarize what was completed vs planned.
Cannot: Modify the plan. Read-only access to the task list.

## Conflict matrix
| Role     | Can plan | Can coach | Can review |
|----------|----------|-----------|------------|
| planner  | YES      | NO        | NO         |
| coach    | NO       | YES       | NO         |
| reviewer | NO       | NO        | YES        |

No single agent instance may hold more than one role simultaneously.