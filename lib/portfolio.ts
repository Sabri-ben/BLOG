"use server";

import { db } from "@/db";
import { projectsTable } from "@/db/schema";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { eq } from "drizzle-orm";

// Consulter tous les projets

export async function getProjects() {
  return await db.select().from(projectsTable);
}

// Consulter un projet

export async function getProject(id: string) {
  const projects = await db
    .select()
    .from(projectsTable)
    .where(eq(projectsTable.id, id));

  return projects[0];
}

// Ajouter un projet

export async function createProject(form: FormData) {
  await requireUser();

  const title = form.get("title");
  const description = form.get("description");
  const url = form.get("url");

  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    !title.trim() ||
    !description.trim()
  ) {
    return;
  }

  await db.insert(projectsTable).values({
    title: title,
    description: description,
    url: typeof url === "string" ? url : null,
  });

  redirect("/portfolio");
}

// Modifier un projet

export async function editProject(form: FormData) {
  await requireUser();

  const id = form.get("id");
  const title = form.get("title");
  const description = form.get("description");
  const url = form.get("url");

  if (
    typeof id !== "string" ||
    typeof title !== "string" ||
    typeof description !== "string" ||
    !title.trim() ||
    !description.trim()
  ) {
    return;
  }

  await db
    .update(projectsTable)
    .set({
      title: title,
      description: description,
      url: typeof url === "string" ? url : null,
    })
    .where(eq(projectsTable.id, id));

  redirect("/portfolio");
}

// Supprimer un projet

export async function deleteProject(id: string) {
  await requireUser();

  await db.delete(projectsTable).where(eq(projectsTable.id, id));

  redirect("/portfolio");
}
