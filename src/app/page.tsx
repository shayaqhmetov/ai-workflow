import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { cn } from "@/lib/utils";

import { getSessionUser } from "@/lib/auth/server";

export default async function Home() {
  const user = await getSessionUser();

  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
        <header className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-muted-foreground">AI Workflows</span>
            <span className="text-lg font-semibold">Agent Workflow Builder</span>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <Link
                href="/dashboard"
                className={cn(buttonVariants({ size: "sm" }))}
              >
                Go to dashboard
              </Link>
            ) : (
              <Link href="/login" className={cn(buttonVariants({ size: "sm" }))}>
                Log in
              </Link>
            )}
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Build software with AI agents</CardTitle>
              <CardDescription>
                A minimal Next.js + shadcn/ui starter: landing, mock auth, and a dashboard shell
                for constructing agent workflows.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-3">
                <Link
                  href={user ? "/dashboard" : "/login"}
                  className={cn(buttonVariants())}
                >
                  Get started
                </Link>
                <a
                  href="https://ui.shadcn.com"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  shadcn/ui
                </a>
              </div>
              <p className="text-sm text-muted-foreground">
                Mock credentials are documented in the repository README.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What’s inside</CardTitle>
              <CardDescription>Good defaults and a clean structure.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                <li>App Router with public/private route groups</li>
                <li>Cookie-based mock session + middleware guard</li>
                <li>Server Actions for login/logout</li>
                <li>shadcn/ui components for consistent UI</li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
