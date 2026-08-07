# Security and privacy

## Secret handling

- Never commit API keys, access tokens, cookies, private prompts, or `.env` files.
- Use `.env.example` only for placeholder variable names.
- Treat any secret pasted into a terminal, issue, pull request, chat, or screenshot as exposed: revoke it and replace it.
- Review `git diff --cached` before every commit.

## Memory boundaries

FocusFlow memory is for lightweight planning continuity, not a personal dossier. Store only what is useful for the user's work and that the user has supplied or explicitly approved.

Do not persist passwords, payment information, authentication codes, health details, sensitive personal identifiers, private third-party information, or raw conversation transcripts.

When unsure whether a detail belongs in memory, leave it out and ask the user. A user can delete or replace `memory/MEMORY.md` at any time.

## Reporting

If you find a security issue, do not publish secrets or exploit details in a public issue. Contact the repository owner privately first and include a minimal reproduction, impact, and suggested containment.
