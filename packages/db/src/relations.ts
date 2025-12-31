import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  facebookEventCheckin: {
    person: r.one.person({
      from: r.facebookEventCheckin.personId,
      to: r.person.id,
    }),
  },
  interview: {
    person: r.one.person({
      from: r.interview.personId,
      to: r.person.id,
    }),
  },
  driversLicense: {
    incomes: r.many.income({
      from: r.driversLicense.id.through(r.person.licenseId),
      to: r.income.ssn.through(r.person.ssn),
    }),
  },
  income: {
    driversLicenses: r.many.driversLicense(),
  },
  getFitNowCheckIn: {
    getFitNowMember: r.one.getFitNowMember({
      from: r.getFitNowCheckIn.membershipId,
      to: r.getFitNowMember.id,
    }),
  },
  getFitNowMember: {
    getFitNowCheckIns: r.many.getFitNowCheckIn(),
    person: r.one.person({
      from: r.getFitNowMember.personId,
      to: r.person.id,
    }),
  },
  person: {
    facebookEventCheckins: r.many.facebookEventCheckin(),
    getFitNowMembers: r.many.getFitNowMember(),
    interviews: r.many.interview(),
  },
}));
