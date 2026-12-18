import { pgTable, uuid, text } from "drizzle-orm/pg-core";

export const postsTable = pgTable("posts", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
});

export const usersTable = pgTable("users", {
  id: uuid().defaultRandom().primaryKey(),
  login: text().notNull().unique(),
  password: text().notNull(),
});

export const projectsTable = pgTable("projects", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  url: text(),
});

export const cvEntriesTable = pgTable("cv_entries", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  employer: text().notNull(),
  date: text().notNull(),
  description: text().notNull(),
});
