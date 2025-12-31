import { sqliteTable, integer, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { person } from "./person.js";

export const interview = sqliteTable(
  "interview",
  {
    personId: integer("person_id")
      .notNull()
      .references(() => person.id),
    transcript: text(),
  },
  (table) => [uniqueIndex("interview_person_id_key").on(table.personId)],
);

export const interviewRelations = relations(interview, ({ one }) => ({
  person: one(person, {
    fields: [interview.personId],
    references: [person.id],
  }),
}));
