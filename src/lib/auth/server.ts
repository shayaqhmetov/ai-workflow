import "server-only"

import { cookies } from "next/headers"

import { MOCK_PASSWORD, MOCK_USER, SESSION_COOKIE_NAME } from "./constants"

export type SessionUser = {
  id: string
  name: string
  email: string
}

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
}

export function validateCredentials(input: {
  email: string
  password: string
}): SessionUser | null {
  if (
    input.email.toLowerCase() === MOCK_USER.email.toLowerCase() &&
    input.password === MOCK_PASSWORD
  ) {
    return { ...MOCK_USER }
  }
  return null
}

export async function createSession(userId: string) {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, userId, {
    ...cookieOptions,
    maxAge: 60 * 60 * 24,
  })
}

export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    ...cookieOptions,
    maxAge: 0,
  })
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const userId = cookieStore.get(SESSION_COOKIE_NAME)?.value
  if (!userId) return null

  if (userId === MOCK_USER.id) return { ...MOCK_USER }
  return null
}

export async function getRequiredSessionUser(): Promise<SessionUser> {
  const user = await getSessionUser()
  if (!user) {
    throw new Error("Unauthenticated: session missing")
  }
  return user
}
