# Contributing to FocusFlow

Thanks for helping make FocusFlow clearer, calmer, and more portable.

## Before opening a pull request

1. Read [`SOUL.md`](SOUL.md), [`RULES.md`](RULES.md), and [`DUTIES.md`](DUTIES.md).
2. Keep one role per turn and preserve the planner/coach/reviewer boundaries.
3. Add or update a scenario when changing a behavior rule.
4. Run the local checks:

   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts/verify.ps1
   ```

   On macOS or Linux:

   ```bash
   bash scripts/verify.sh
   ```

5. Review the staged diff for secrets and accidental memory changes.

## Design principles

- Prefer a smaller, testable rule over a broad motivational instruction.
- Keep user confirmation visible wherever time, scope, or priorities change.
- Do not add a task to an overwhelmed user's plan without permission.
- Keep new skills, tools, and workflows listed in `agent.yaml` and covered by the contract check.
- Keep docs concrete enough for a new contributor to reproduce the behavior.

## Pull requests

Explain the user problem, the files changed, how you verified the change, and any tradeoff a reviewer should notice. Behavior changes should include a before/after example or a scenario fixture.
