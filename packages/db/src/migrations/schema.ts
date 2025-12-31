import {
  sqliteTable,
  integer,
  text,
  numeric,
  primaryKey,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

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

export const person = sqliteTable("person", {
  id: integer().primaryKey(),
  name: text(),
  licenseId: integer("license_id").references(() => driversLicense.id),
  addressNumber: integer("address_number"),
  addressStreetName: text("address_street_name"),
  ssn: numeric().references(() => income.ssn),
});

export const crimeSceneReport = sqliteTable("crime_scene_report", {
  id: integer().primaryKey({ autoIncrement: true }),
  date: integer(),
  type: text(),
  description: text(),
  city: text(),
});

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
  ]
);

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
  ]
);

export const getFitNowMember = sqliteTable("get_fit_now_member", {
  id: text().primaryKey().notNull(),
  personId: integer("person_id").references(() => person.id),
  name: text(),
  membershipStartDate: integer("membership_start_date"),
  membershipStatus: text("membership_status"),
});

export const income = sqliteTable("income", {
  ssn: text().primaryKey().notNull(),
  annualIncome: integer("annual_income"),
});

export const interview = sqliteTable(
  "interview",
  {
    personId: integer("person_id")
      .notNull()
      .references(() => person.id),
    transcript: text(),
  },
  (table) => [uniqueIndex("interview_person_id_key").on(table.personId)]
);

export const solution = sqliteTable("solution", {
  user: integer().primaryKey({ autoIncrement: true }).notNull(),
  value: text(),
});
