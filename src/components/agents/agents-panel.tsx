"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import type { Agent, AgentProvider } from "@/lib/agents/types"
import {
  loadAgentsFromStorage,
  saveAgentsToStorage,
} from "@/lib/agents/storage"

function providerLabel(provider: AgentProvider) {
  switch (provider) {
    case "claude":
      return "Claude"
    case "gpt":
      return "GPT"
    case "copilot":
      return "Copilot"
  }
}

function newId() {
  return `agent_${globalThis.crypto?.randomUUID?.() ?? Math.random().toString(16).slice(2)}`
}

export function AgentsPanel({ initialAgents }: { initialAgents: Agent[] }) {
  // Important for hydration: first client render must match the server-rendered HTML.
  // We load localStorage AFTER mount to avoid SSR/client mismatches.
  const [agents, setAgents] = React.useState<Agent[]>(initialAgents)

  const [name, setName] = React.useState("")
  const [provider, setProvider] = React.useState<AgentProvider>("claude")

  const [isConnecting, setIsConnecting] = React.useState(false)
  const [connectError, setConnectError] = React.useState<string | null>(null)
  const [connectDetails, setConnectDetails] = React.useState<string | null>(null)

  React.useEffect(() => {
    const stored = loadAgentsFromStorage()
    if (stored && stored.length) {
      setAgents(stored)
    }
  }, [])

  React.useEffect(() => {
    saveAgentsToStorage(agents)
  }, [agents])

  async function addAgent() {
    const trimmedName = name.trim()
    if (!trimmedName) return

    setConnectError(null)
    setConnectDetails(null)

    const now = new Date().toISOString()
    const id = newId()

    if (provider === "claude") {
      setIsConnecting(true)
      try {
        const res = await fetch("/api/claude/test", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({}),
        })

        const data = (await res.json().catch(() => null)) as
          | { ok: true }
          | { ok: false; error?: string; details?: string; requestId?: string }
          | null

        if (!res.ok || !data || ("ok" in data && data.ok === false)) {
          const message =
            (data && "error" in data && data.error) ||
            "Unable to connect to Claude API."
          setConnectError(message)
          const detailsParts: string[] = []
          if (data && "requestId" in data && data.requestId) {
            detailsParts.push(`request-id: ${data.requestId}`)
          }
          if (data && "details" in data && data.details) {
            detailsParts.push(data.details)
          }
          setConnectDetails(detailsParts.length ? detailsParts.join("\n") : null)
          setAgents((prev) => [
            {
              id,
              name: trimmedName,
              provider,
              notes: undefined,
              connection: {
                status: "error",
                message,
                lastAttemptAt: now,
              },
              createdAt: now,
            },
            ...prev,
          ])
          return
        }

        const agent: Agent = {
          id,
          name: trimmedName,
          provider,
          notes: undefined,
          connection: { status: "connected", connectedAt: now },
          createdAt: now,
        }

        setAgents((prev) => [agent, ...prev])
        setName("")
      } catch {
        const message = "Network error while connecting to Claude API."
        setConnectError(message)
        setConnectDetails(null)
        setAgents((prev) => [
          {
            id,
            name: trimmedName,
            provider,
            notes: undefined,
            connection: {
              status: "error",
              message,
              lastAttemptAt: now,
            },
            createdAt: now,
          },
          ...prev,
        ])
        return
      } finally {
        setIsConnecting(false)
      }
    }

    const agent: Agent = {
      id,
      name: trimmedName,
      provider,
      notes: undefined,
      connection: { status: "disconnected" },
      createdAt: now,
    }

    setAgents((prev) => [agent, ...prev])
    setName("")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Agents</CardTitle>
        <CardDescription>
          Create agent “instances”. Claude connection uses a server-side env var; other providers are
          coming soon.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="agent-name">Name</Label>
            <Input
              id="agent-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Claude - Requirements"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="agent-provider">Provider</Label>
            <div className="relative">
              <select
                id="agent-provider"
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={provider}
                onChange={(e) => setProvider(e.target.value as AgentProvider)}
              >
                <option value="claude">Claude</option>
                <option value="gpt">GPT</option>
                <option value="copilot">Copilot</option>
              </select>
            </div>
          </div>

          {provider === "claude" ? (
            <div className="space-y-2 md:col-span-2">
              <Label>Claude connection</Label>
              <p className="text-sm text-muted-foreground">
                Set <span className="font-mono">ANTHROPIC_API_KEY</span> on the server (e.g.
                <span className="font-mono"> .env.local</span>) and we’ll validate it when adding the
                agent.
              </p>
            </div>
          ) : (
            <div className="space-y-2 md:col-span-2">
              <Label>Connection</Label>
              <p className="text-sm text-muted-foreground">
                API connections for {providerLabel(provider)} are not implemented yet.
              </p>
            </div>
          )}

          <div className="md:col-span-4">
            {connectError ? (
              <div className="mb-3 space-y-2" role="alert">
                <p className="text-sm text-destructive">{connectError}</p>
                {connectDetails ? (
                  <pre className="max-h-40 overflow-auto rounded-md border bg-muted p-3 text-xs text-muted-foreground">
                    {connectDetails}
                  </pre>
                ) : null}
              </div>
            ) : null}

            <Button type="button" onClick={addAgent} disabled={!name.trim() || isConnecting}>
              {provider === "claude"
                ? isConnecting
                  ? "Connecting…"
                  : "Validate & add agent"
                : "Add agent"}
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {agents.length === 0 ? (
            <p className="text-sm text-muted-foreground">No agents yet.</p>
          ) : (
            <div className="grid gap-3">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex flex-col gap-1 rounded-lg border bg-card px-4 py-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-medium">{agent.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {providerLabel(agent.provider)}
                      {agent.connection.status === "connected" ? " • Connected" : ""}
                      {agent.connection.status === "disconnected" ? " • Disconnected" : ""}
                      {agent.connection.status === "error" ? " • Error" : ""}
                    </div>
                  </div>
                  {agent.connection.status === "error" ? (
                    <div className="text-sm text-destructive">{agent.connection.message}</div>
                  ) : null}
                  {agent.notes ? (
                    <div className="text-sm text-muted-foreground">{agent.notes}</div>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
