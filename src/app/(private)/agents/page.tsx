import { AgentsPanel } from "@/components/agents/agents-panel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { initialMockAgents } from "@/lib/agents/mock"
import { getRequiredSessionUser } from "@/lib/auth/server"

export default async function AgentsPage() {
  const user = await getRequiredSessionUser()

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Agents</h1>
        <p className="text-sm text-muted-foreground">Signed in as {user.email}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Agent management</CardTitle>
          <CardDescription>
            Add and connect agent instances (Claude now; more providers later).
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Agents are currently stored in browser localStorage (mock MVP).
        </CardContent>
      </Card>

      <AgentsPanel initialAgents={initialMockAgents} />
    </div>
  )
}
