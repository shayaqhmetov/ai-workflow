AI Workflows is a minimal Next.js + shadcn/ui starter for a product that will construct AI agent workflows to build software solutions.

It includes:
- Landing page (`/`)
- Mock login (`/login`)
- Protected dashboard (`/dashboard`)

## Getting Started

Install deps and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Mock credentials

- Email: `demo@aiworkflows.dev`
- Password: `demo123`

## Claude API

To connect a Claude agent, set a server env var:

```bash
# .env.local
ANTHROPIC_API_KEY=your_key_here
```

## Notes

- Auth is intentionally mock/simple: a cookie is set on login and `middleware.ts` guards `/dashboard`.
- See the docs in `docs/` for the intended domain model and next steps.

## Docs

- `docs/project-structure.md`
- `docs/auth.md`
- `docs/claude-connection.md`
- `docs/ai-agent-workflows.md`
- `docs/architecture.md`

## Tech

- Next.js (App Router) + React + TypeScript
- Tailwind CSS + shadcn/ui
- Server Actions for login/logout

## Scripts

```bash
npm run lint
npm run build
npm start
```
