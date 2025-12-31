import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { person } from "./person.js";

export const driversLicense = sqliteTable("drivers_license", {
  id: integer().primaryKey(),
  age: integer(),
  height: integer(),
  eyeColor: text("eye_color"),
  hairColor: text("hair_color"),
  gender: text(),
  plateNumber: text("plate_number"),
  carMake: text("car_make"),
  carModel: text("car_model"),
});

export const driversLicenseRelations = relations(driversLicense, ({ many }) => ({
  people: many(person),
}));
