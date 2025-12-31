import { sqliteTable, integer, text, numeric } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import { driversLicense } from "./drivers-license.js";
import { income } from "./income.js";
import { facebookEventCheckin } from "./facebook-event-checkin.js";
import { getFitNowMember } from "./get-fit-now-member.js";
import { interview } from "./interview.js";

export const person = sqliteTable("person", {
  id: integer().primaryKey(),
  name: text(),
  licenseId: integer("license_id").references(() => driversLicense.id),
  addressNumber: integer("address_number"),
  addressStreetName: text("address_street_name"),
  ssn: numeric().references(() => income.ssn),
});

export const personRelations = relations(person, ({ one, many }) => ({
  driversLicense: one(driversLicense, {
    fields: [person.licenseId],
    references: [driversLicense.id],
  }),
  income: one(income, {
    fields: [person.ssn],
    references: [income.ssn],
  }),
  facebookEventCheckins: many(facebookEventCheckin),
  getFitNowMembers: many(getFitNowMember),
  interviews: many(interview),
}));
