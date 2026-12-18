"use server";

import { db } from "@/db";
import { cvEntriesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";

export async function getCVEntries() {
  return await db.select().from(cvEntriesTable);
}

export async function getCVEntry(id: string) {
  const entries = await db
    .select()
    .from(cvEntriesTable)
    .where(eq(cvEntriesTable.id, id));

  return entries[0];
}

export async function createCVEntry(form: FormData) {
  await requireUser();

  const title = String(form.get("title") ?? "");
  const employer = String(form.get("employer") ?? "");
  const date = String(form.get("date") ?? "");
  const description = String(form.get("description") ?? "");

  if (
    !title.trim() ||
    !employer.trim() ||
    !date.trim() ||
    !description.trim()
  ) {
    return;
  }

  await db.insert(cvEntriesTable).values({
    title,
    employer,
    date,
    description,
  });

  redirect("/cv");
}

export async function editCVEntry(form: FormData) {
  await requireUser();

  const id = String(form.get("id") ?? "");
  const title = String(form.get("title") ?? "");
  const employer = String(form.get("employer") ?? "");
  const date = String(form.get("date") ?? "");
  const description = String(form.get("description") ?? "");

  if (
    !id ||
    !title.trim() ||
    !employer.trim() ||
    !date.trim() ||
    !description.trim()
  ) {
    return;
  }

  await db
    .update(cvEntriesTable)
    .set({
      title,
      employer,
      date,
      description,
    })
    .where(eq(cvEntriesTable.id, id));

  redirect("/cv");
}

export async function deleteCVEntry(id: string) {
  await requireUser();

  await db.delete(cvEntriesTable).where(eq(cvEntriesTable.id, id));

  redirect("/cv");
}
