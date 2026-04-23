import type { Agent } from "./types"

const STORAGE_KEY = "aiwf_agents_v1"

export function loadAgentsFromStorage(): Agent[] | null {
  if (typeof window === "undefined") return null

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return null

    const normalized: Agent[] = []
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue

      const record = item as Record<string, unknown>
      const id = typeof record.id === "string" ? record.id : null
      const name = typeof record.name === "string" ? record.name : null
      const provider =
        record.provider === "claude" ||
        record.provider === "gpt" ||
        record.provider === "copilot"
          ? (record.provider as Agent["provider"])
          : null
      const createdAt = typeof record.createdAt === "string" ? record.createdAt : null

      if (!id || !name || !provider || !createdAt) continue

      const notes = typeof record.notes === "string" ? record.notes : undefined
      const connection =
        record.connection && typeof record.connection === "object"
          ? (record.connection as Agent["connection"])
          : ({ status: "disconnected" } as const)

      normalized.push({
        id,
        name,
        provider,
        notes,
        connection,
        createdAt,
      })
    }

    return normalized
  } catch {
    return null
  }
}

export function saveAgentsToStorage(agents: Agent[]) {
  if (typeof window === "undefined") return

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(agents))
  } catch {
    // ignore write failures (private mode, quota, etc.)
  }
}
