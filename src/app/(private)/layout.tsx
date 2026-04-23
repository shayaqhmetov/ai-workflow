import Link from "next/link"

import { Button } from "@/components/ui/button"

import { getSessionUser } from "@/lib/auth/server"

import { logoutAction } from "../(public)/login/actions"

import { SidebarNav } from "./_components/sidebar-nav"

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getSessionUser()

  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-sm font-semibold">
            AI Workflows
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {user ? user.email : ""}
            </span>
            <form action={logoutAction}>
              <Button type="submit" variant="outline" size="sm">
                Log out
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="flex-1">
        <div className="mx-auto flex w-full max-w-5xl gap-6 px-6 py-6">
          <aside className="w-56 shrink-0">
            <div className="rounded-lg border bg-card p-2">
              <SidebarNav />
            </div>
          </aside>
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}
