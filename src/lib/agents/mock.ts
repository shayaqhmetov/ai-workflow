import type { Agent } from "./types"

export const initialMockAgents: Agent[] = [
  {
    id: "agent_claude",
    name: "Claude (General)",
    provider: "claude",
    notes: "Good at reasoning and long-form writing.",
    connection: { status: "disconnected" },
    createdAt: new Date("2026-01-01T00:00:00.000Z").toISOString(),
  },
  {
    id: "agent_gpt",
    name: "GPT (General)",
    provider: "gpt",
    notes: "Good default agent for coding tasks.",
    connection: { status: "disconnected" },
    createdAt: new Date("2026-01-02T00:00:00.000Z").toISOString(),
  },
  {
    id: "agent_copilot",
    name: "Copilot",
    provider: "copilot",
    notes: "Useful for IDE-assisted coding.",
    connection: { status: "disconnected" },
    createdAt: new Date("2026-01-03T00:00:00.000Z").toISOString(),
  },
]
