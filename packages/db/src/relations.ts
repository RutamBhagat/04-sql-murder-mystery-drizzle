import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  facebookEventCheckin: {
    person: r.one.person({
      from: r.facebookEventCheckin.personId,
      to: r.person.id,
    }),
  },
  getFitNowCheckIn: {
    getFitNowMember: r.one.getFitNowMember({
      from: r.getFitNowCheckIn.membershipId,
      to: r.getFitNowMember.id,
    }),
  },
  getFitNowMember: {
    person: r.one.person({
      from: r.getFitNowMember.personId,
      to: r.person.id,
    }),
    getFitNowCheckIns: r.many.getFitNowCheckIn(),
  },
  interview: {
    person: r.one.person({
      from: r.interview.personId,
      to: r.person.id,
    }),
  },
  income: {
    person: r.one.person({
      from: r.income.ssn,
      to: r.person.ssn,
    }),
  },
  driversLicense: {
    person: r.one.person({
      from: r.driversLicense.id,
      to: r.person.licenseId,
    }),
  },
  person: {
    income: r.one.income({
      from: r.person.ssn,
      to: r.income.ssn,
    }),
    driversLicense: r.one.driversLicense({
      from: r.person.licenseId,
      to: r.driversLicense.id,
    }),
    interview: r.one.interview({
      from: r.person.id,
      to: r.interview.personId,
    }),
    getFitNowMember: r.one.getFitNowMember({
      from: r.person.id,
      to: r.getFitNowMember.personId,
    }),
    facebookEventCheckins: r.many.facebookEventCheckin(),
  },
}));
