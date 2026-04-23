import Link from "next/link"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { getSessionUser } from "@/lib/auth/server"

import { LoginForm } from "./login-form"

export default async function LoginPage() {
  const user = await getSessionUser()

  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-16">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
          <p className="text-sm text-muted-foreground">
            Use the mock credentials from the README.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>
              {user ? (
                <>
                  You’re already logged in. Go to the <Link href="/dashboard" className="underline">dashboard</Link>.
                </>
              ) : (
                "Sign in to continue to your dashboard."
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {user ? null : <LoginForm />}
          </CardContent>
        </Card>

        <p className="text-sm text-muted-foreground">
          <Link href="/" className="underline">
            Back to landing
          </Link>
        </p>
      </div>
    </main>
  )
}
