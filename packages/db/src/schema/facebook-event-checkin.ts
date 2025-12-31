import { sqliteTable, integer, text, primaryKey } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { person } from "./person.js";

export const facebookEventCheckin = sqliteTable(
  "facebook_event_checkin",
  {
    personId: integer("person_id")
      .notNull()
      .references(() => person.id),
    eventId: integer("event_id").notNull(),
    eventName: text("event_name"),
    date: integer().notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.personId, table.eventId, table.date],
      name: "facebook_event_checkin_person_id_event_id_date_pk",
    }),
  ],
);

export const facebookEventCheckinRelations = relations(facebookEventCheckin, ({ one }) => ({
  person: one(person, {
    fields: [facebookEventCheckin.personId],
    references: [person.id],
  }),
}));
