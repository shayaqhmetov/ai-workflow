"use server"

import { redirect } from "next/navigation"

import { createSession, deleteSession, validateCredentials } from "@/lib/auth/server"

export type LoginState = { error: string | null }

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim()
  const password = String(formData.get("password") ?? "")

  const user = validateCredentials({ email, password })
  if (!user) {
    return { error: "Invalid email or password." }
  }

  await createSession(user.id)
  redirect("/dashboard")
}

export async function logoutAction(): Promise<void> {
  await deleteSession()
  redirect("/")
}
