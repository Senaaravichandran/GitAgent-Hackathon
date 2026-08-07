# Changelog

All eight upgrades were delivered as separate commits and pushed to `main` one at a time.

## 1.2.0 - final project polish

- Commit `c01dd97`: Hardened the manifest baseline, added `.editorconfig`, and added the MIT license.
- Commit `98f1f79`: Deepened planner, task-breaker, and coach behavior; added the session-review skill.
- Commit `8653931`: Added session context, review and re-entry workflows, and explicit role handoff contracts.
- Commit `a93d9b6`: Added privacy-aware memory rules, security guidance, and deletion/retention policy.
- Commit `f4cbd3e`: Added the 90-second demo and calibration scenarios for every core mode.
- Commit `815ae64`: Added the dependency-free contract checker and Windows/POSIX verification entry points.
- Commit `7d419dc`: Added CI quality gates, prompt artifact export, contributor guidance, and issue templates.
- Final commit: Refreshed the README, added this changelog, and added the complete project guide.

## Starting point

- `35064b7`: Initial FocusFlow productivity agent.
- `d8ea380`: GitAgent v0.1 layout with skills, tools, workflows, memory, examples, CI, and hackathon docs.

## Upgrade policy

Behavior changes should include a scenario fixture, preserve role boundaries, update `agent.yaml` when adding capabilities, and pass both the local contract check and official GitAgent validation.
