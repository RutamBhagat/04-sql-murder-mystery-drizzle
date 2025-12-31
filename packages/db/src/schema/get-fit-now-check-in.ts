import { sqliteTable, integer, text, primaryKey } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { getFitNowMember } from "./get-fit-now-member.js";

export const getFitNowCheckIn = sqliteTable(
  "get_fit_now_check_in",
  {
    membershipId: text("membership_id")
      .notNull()
      .references(() => getFitNowMember.id),
    checkInDate: integer("check_in_date").notNull(),
    checkInTime: integer("check_in_time").notNull(),
    checkOutTime: integer("check_out_time"),
  },
  (table) => [
    primaryKey({
      columns: [table.membershipId, table.checkInDate, table.checkInTime],
      name: "get_fit_now_check_in_membership_id_check_in_date_check_in_time_pk",
    }),
  ],
);

export const getFitNowCheckInRelations = relations(getFitNowCheckIn, ({ one }) => ({
  getFitNowMember: one(getFitNowMember, {
    fields: [getFitNowCheckIn.membershipId],
    references: [getFitNowMember.id],
  }),
}));
