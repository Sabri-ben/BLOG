"use server"

import { db } from "@/db"
import { projectsTable } from "@/db/schema"
import { redirect } from "next/navigation"
import { requireAdmin } from "@/lib/auth"

export async function getProjects() {
  return await db.select().from(projectsTable)
}

export async function createProject(form: FormData) {
  await requireAdmin()

  const title = form.get("title")
  const description = form.get("description")
  const url = form.get("url")

  if (typeof title !== "string" ||
      typeof description !== "string" ||
      !title.trim() ||
      !description.trim()) {
    return
  }

  await db.insert(projectsTable).values({
    title: title,
    description: description,
    url: typeof url === "string" ? url : null
  })

  redirect("/portfolio")
}