"use server";

import { redirect } from "next/navigation";
import { db } from "@/db";
import { postsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth";

export async function getPosts() {
  return await db.select().from(postsTable);
}

export async function getPost(id: string) {
  const posts = await db.select().from(postsTable).where(eq(postsTable.id, id));

  return posts[0];
}

export async function createPost(form: FormData) {
  await requireUser();

  const title = form.get("title");
  const content = form.get("content");

  if (typeof title !== "string" || typeof content !== "string") {
    return;
  }

  await db.insert(postsTable).values({
    title: title,
    content: content,
  });

  redirect("/blog");
}

export async function editPost(form: FormData) {
  await requireUser();

  const id = form.get("id");
  const title = form.get("title");
  const content = form.get("content");

  if (
    typeof id !== "string" ||
    typeof title !== "string" ||
    typeof content !== "string"
  ) {
    return;
  }

  await db
    .update(postsTable)
    .set({
      title: title,
      content: content,
    })
    .where(eq(postsTable.id, id));

  redirect("/blog");
}

export async function deletePost(id: string) {
  await requireUser();

  await db.delete(postsTable).where(eq(postsTable.id, id));

  redirect("/blog");
}
