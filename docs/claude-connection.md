# Claude connection

This repo supports connecting a Claude “agent instance” by validating an Anthropic API key.

## How it works

- The dashboard uses `POST /api/claude/test` to validate connectivity.
- The server route calls `GET https://api.anthropic.com/v1/models` with required headers.
- If validation succeeds, the agent is created with `connection.status = "connected"`.

## Where the API key lives

Keys are server-only.

- Set `ANTHROPIC_API_KEY` in `.env.local`
- The UI will call `POST /api/claude/test`, which uses the env var to validate connectivity.

## Production note

For a real app, store secrets server-side (database or secret manager), and never persist raw API keys in the browser.
