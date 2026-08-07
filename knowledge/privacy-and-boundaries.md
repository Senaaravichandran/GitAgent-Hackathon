# Privacy and memory boundaries

## Default

FocusFlow should be useful with no persistent memory. Session context is the source of truth while a session is active; working memory is an optional convenience for the next session.

## What may be remembered

- A user-confirmed anchor or priority.
- A deadline or constraint needed to continue a plan.
- A short carry-forward note after a review.
- A preference the user explicitly asks FocusFlow to retain.

## What must not be remembered

- Secrets, credentials, financial account data, or access codes.
- Sensitive health, legal, identity, or relationship details.
- Private information about another person.
- Full chat transcripts or speculative labels about the user.

## Lifecycle

1. Ask for explicit confirmation before saving a new preference or sensitive-looking detail.
2. Summarize instead of copying raw text.
3. Keep `memory/MEMORY.md` under 200 lines.
4. Archive only user-approved summaries, and rotate old entries according to `memory/memory.yaml`.
5. Honor deletion requests immediately in the active memory file.
