import { relations } from "drizzle-orm/relations";
import { driversLicense, person, income, facebookEventCheckin, getFitNowMember, getFitNowCheckIn, interview } from "./schema";

export const personRelations = relations(person, ({one, many}) => ({
	driversLicense: one(driversLicense, {
		fields: [person.licenseId],
		references: [driversLicense.id]
	}),
	income: one(income, {
		fields: [person.ssn],
		references: [income.ssn]
	}),
	facebookEventCheckins: many(facebookEventCheckin),
	getFitNowMembers: many(getFitNowMember),
	interviews: many(interview),
}));

export const driversLicenseRelations = relations(driversLicense, ({many}) => ({
	people: many(person),
}));

export const incomeRelations = relations(income, ({many}) => ({
	people: many(person),
}));

export const facebookEventCheckinRelations = relations(facebookEventCheckin, ({one}) => ({
	person: one(person, {
		fields: [facebookEventCheckin.personId],
		references: [person.id]
	}),
}));

export const getFitNowCheckInRelations = relations(getFitNowCheckIn, ({one}) => ({
	getFitNowMember: one(getFitNowMember, {
		fields: [getFitNowCheckIn.membershipId],
		references: [getFitNowMember.id]
	}),
}));

export const getFitNowMemberRelations = relations(getFitNowMember, ({one, many}) => ({
	getFitNowCheckIns: many(getFitNowCheckIn),
	person: one(person, {
		fields: [getFitNowMember.personId],
		references: [person.id]
	}),
}));

export const interviewRelations = relations(interview, ({one}) => ({
	person: one(person, {
		fields: [interview.personId],
		references: [person.id]
	}),
}));