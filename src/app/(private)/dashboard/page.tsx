import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { getRequiredSessionUser } from "@/lib/auth/server"
import { cn } from "@/lib/utils"

export default async function DashboardPage() {
  const user = await getRequiredSessionUser()

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Signed in as {user.email}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Agent workflow builder (placeholder)</CardTitle>
          <CardDescription>
            This is where you’ll construct AI agent workflows to build software solutions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>Next steps you can implement:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Define workflow primitives: Agents, Tools, Steps, Artifacts</li>
            <li>Create a workflow editor UI (forms + drag/drop)</li>
            <li>Persist workflows (DB) and execute them (queue/worker)</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Manage agents</CardTitle>
          <CardDescription>Connect Claude and create agent instances.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/agents" className={cn(buttonVariants({ variant: "outline" }))}>
            Go to Agents
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
