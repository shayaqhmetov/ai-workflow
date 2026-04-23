# AI agent workflows (intended direction)

The dashboard is currently a placeholder. The long-term goal is a system that helps construct and execute AI agent workflows for building software.

## Suggested primitives

- **Agent**: role + capabilities + prompt + tools
- **Tool**: API/function an agent can call
- **Step**: unit of work in a workflow (may invoke one or more agents)
- **Artifact**: files/specs produced by steps (e.g., PRD, tasks, code patches)
- **Run**: an execution instance of a workflow (with logs and outputs)

## Suggested next implementation steps

- Model types for these primitives (TypeScript types first)
- Create CRUD UI for workflows in the dashboard
- Add persistence (e.g., SQLite/Postgres + ORM)
- Add an execution layer (queue/worker) with observability
