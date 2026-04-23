export type AgentProvider = "claude" | "gpt" | "copilot"

export type AgentConnection =
  | { status: "disconnected" }
  | { status: "connected"; connectedAt: string }
  | { status: "error"; message: string; lastAttemptAt: string }

export type Agent = {
  id: string
  name: string
  provider: AgentProvider
  notes?: string
  connection: AgentConnection
  createdAt: string
}
