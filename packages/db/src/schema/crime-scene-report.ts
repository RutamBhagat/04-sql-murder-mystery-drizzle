import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import {
  createInsertSchema,
  createUpdateSchema,
  createSelectSchema,
} from "drizzle-zod";

export const crimeSceneReport = sqliteTable("crime_scene_report", {
  id: integer().primaryKey({ autoIncrement: true }),
  date: integer(),
  type: text(),
  description: text(),
  city: text(),
});

export const insertCrimeSceneReportSchema =
  createInsertSchema(crimeSceneReport);
export const updateCrimeSceneReportSchema =
  createUpdateSchema(crimeSceneReport);
export const selectCrimeSceneReportSchema =
  createSelectSchema(crimeSceneReport);
