import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { person } from "./person.js";

export const income = sqliteTable("income", {
  ssn: text().primaryKey().notNull(),
  annualIncome: integer("annual_income"),
});

export const incomeRelations = relations(income, ({ many }) => ({
  people: many(person),
}));
