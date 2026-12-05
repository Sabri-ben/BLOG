"use server"

import { db } from "@/db"
import { usersTable } from "@/db/schema"
import { hash, compare } from "bcryptjs"
import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"
import { createSession, getSession, deleteSession } from "@/lib/session"

export async function register(form: FormData) {
  const login = form.get("login")
  const password = form.get("password")

  if (typeof login !== "string" ||
      typeof password !== "string") {
    return
  }

  if (!login.trim() || !password ||
      new TextEncoder().encode(password).length > 72) {
    return
  }

  const hashedPassword = await hash(password, 10)

  await db.insert(usersTable).values({
    login: login,
    password: hashedPassword
  }).onConflictDoNothing({
    target: usersTable.login
  })

  redirect("/login")
}

export async function login(form: FormData) {
  const login = form.get("login")
  const password = form.get("password")

  if (typeof login !== "string" ||
      typeof password !== "string") {
    return
  }

  const users = await db.select()
    .from(usersTable)
    .where(eq(usersTable.login, login))

  const user = users[0]

  if (!user) {
    redirect("/login?error=1")
  }

  const valid = await compare(password, user.password)

  if (!valid) {
    redirect("/login?error=1")
  }

  await createSession(user.id)

  redirect("/")
}

export async function getCurrentUser() {
  const userId = await getSession()

  if (!userId) {
    return null
  }

  const users = await db.select({
    id: usersTable.id,
    login: usersTable.login
  })
    .from(usersTable)
    .where(eq(usersTable.id, userId))

  return users[0] ?? null
}

export async function logout() {
  await deleteSession()
  redirect("/login")
}

export async function requireAdmin() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/login")
  }

  if (user.login !== process.env.ADMIN_LOGIN) {
    redirect("/")
  }

  return user
}
export async function isAdmin() {
  const user = await getCurrentUser()

  return user !== null &&
    user.login === process.env.ADMIN_LOGIN
}