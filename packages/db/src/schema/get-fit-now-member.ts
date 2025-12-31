import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { person } from "./person.js";
import { getFitNowCheckIn } from "./get-fit-now-check-in.js";

export const getFitNowMember = sqliteTable("get_fit_now_member", {
  id: text().primaryKey().notNull(),
  personId: integer("person_id").references(() => person.id),
  name: text(),
  membershipStartDate: integer("membership_start_date"),
  membershipStatus: text("membership_status"),
});

export const getFitNowMemberRelations = relations(getFitNowMember, ({ one, many }) => ({
  getFitNowCheckIns: many(getFitNowCheckIn),
  person: one(person, {
    fields: [getFitNowMember.personId],
    references: [person.id],
  }),
}));
