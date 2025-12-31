import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const solution = sqliteTable("solution", {
  user: integer().primaryKey({ autoIncrement: true }).notNull(),
  value: text(),
});
