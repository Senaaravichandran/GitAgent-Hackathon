# FocusFlow project guide

This is the full implementation reference for contributors, judges, and future maintainers.

## 1. Runtime contract

The GitAgent host loads `agent.yaml`, then follows the identity, rules, role, skill, tool, and workflow files named by the manifest or fallback instructions. The model is a replaceable adapter; the repository owns the behavior contract.

Manifest defaults:

- Preferred model: `mistral-large-latest`.
- Fallback models: Claude Sonnet 4.5 and GPT-4o.
- Temperature: `0.4`.
- Maximum output tokens: `8192`.
- Maximum turns: `40`.
- Timeout: `180` seconds.
- Delegation: explicit.

## 2. Load order and authority

1. `SOUL.md` defines voice and values.
2. `RULES.md` defines hard limits and must win over convenience.
3. `DUTIES.md` defines which role may act.
4. The matching skill defines the interaction protocol.
5. Tools provide current, read-only context.
6. Workflows define sequence and handoff outputs.
7. `memory/MEMORY.md` is optional continuity, never a replacement for current user input.

If two files appear to conflict, preserve safety, user confirmation, role separation, and the stricter limit; then document the resolution in a pull request.

## 3. Role contracts

### Planner

Owns the anchor question, priority cap, timeboxing, buffer, and confirmation. It can draft or revise a plan only with the user's approval. It hands distraction to the coach and retrospective requests to the reviewer.

### Task breaker

Owns decomposition of one heavy or unclear item. It produces at most five verb-led, observable steps, each under 45 minutes, with done-when criteria and a first move. It does not create a day plan.

### Coach

Owns the immediate response to distraction, overwhelm, procrastination, and energy crashes. It asks one diagnostic question, offers one small intervention, and preserves the existing plan. It hands scheduling changes to the planner.

### Reviewer

Owns a read-only comparison of anchor, priorities, task outcomes, partial work, and parked work. It does not mark tasks done, reorder tomorrow, or infer reasons the user did not provide.

## 4. Tool contracts

| Tool | Read/write | Inputs | Outputs |
|---|---|---|---|
| `get-current-time` | Read-only | Optional IANA timezone | UTC/local ISO timestamps and weekday |
| `list-tasks` | Read-only | `include_completed` | Session tasks with title, status, and notes |
| `get-session-context` | Read-only | Optional `include_history` | Anchor, priorities, locked blocks, last break, local date |

Tools are specifications, not hidden storage. An adapter must not treat a read call as permission to mutate user state.

## 5. Workflow contracts

- `daily-planning.yaml`: anchor -> current time -> task collection -> schedule -> possible coach handoff.
- `break-down-stuck-task.yaml`: decompose -> user sanity check -> planner handoff.
- `focus-reentry.yaml`: name state -> choose five-minute re-entry -> ask whether to continue or hand off.
- `session-review.yaml`: load context -> compare facts -> close with read-only summary.

Each step names its skill, dependencies, and output. This makes the flows portable to hosts that can orchestrate declarative steps and readable to hosts that cannot.

## 6. Memory model

`memory/memory.yaml` defines a working layer capped at 200 lines and a monthly archive. Memory updates happen at session end or explicit save, but new preferences and sensitive-looking content require confirmation. Allowed categories are anchors, priorities, deadlines, constraints, carry-forward notes, and explicit preferences. Secrets, credentials, health data, identity numbers, raw transcripts, and private third-party data are forbidden.

## 7. Validation model

`scripts/check-contract.mjs` is intentionally dependency-free. It checks:

- Required files and new manifest entries exist.
- Every skill has frontmatter name and description.
- Role, priority-cap, secret-handling, and memory-deletion invariants are present.
- Working memory stays under 200 lines.
- Tracked files do not contain common private-key or AWS-key patterns.

The GitAgent CLI then validates the official manifest shape and exports the assembled system prompt. CI runs both layers on every push and pull request.

## 8. Extension recipe

To add a skill:

1. Create `skills/<name>/SKILL.md` with frontmatter, activation phrases, output shape, and role boundary.
2. Add the name to `agent.yaml`.
3. Add a lightweight role prompt under `agents/` if it needs delegation.
4. Add or update a workflow if the behavior has ordered steps.
5. Add a scenario and a failure signal.
6. Extend the required-file list and contract checker.
7. Run both verification commands and document the change.

To add a tool, define read/write annotations, input schema, output schema, confirmation requirements, and privacy impact. Default to read-only.

## 9. Design decisions

- **Five priorities:** protects capacity and makes tradeoffs visible.
- **One anchor:** preserves a meaningful definition of a successful day.
- **Confirmation before change:** keeps the user in control of scope and time.
- **Explicit roles:** prevents coaching from silently becoming planning or reviewing from becoming execution.
- **Plain files:** makes behavior portable, diffable, and hackathon-judgeable.
- **No runtime dependency for core checks:** keeps repository health testable on a fresh clone.
