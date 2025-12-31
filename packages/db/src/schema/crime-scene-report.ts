import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const crimeSceneReport = sqliteTable("crime_scene_report", {
  id: integer().primaryKey({ autoIncrement: true }),
  date: integer(),
  type: text(),
  description: text(),
  city: text(),
});
