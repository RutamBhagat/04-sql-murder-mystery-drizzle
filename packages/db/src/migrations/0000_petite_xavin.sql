-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE `drivers_license` (
	`id` integer PRIMARY KEY,
	`age` integer,
	`height` integer,
	`eye_color` text,
	`hair_color` text,
	`gender` text,
	`plate_number` text,
	`car_make` text,
	`car_model` text
);
--> statement-breakpoint
CREATE TABLE `person` (
	`id` integer PRIMARY KEY,
	`name` text,
	`license_id` integer,
	`address_number` integer,
	`address_street_name` text,
	`ssn` numeric,
	FOREIGN KEY (`license_id`) REFERENCES `drivers_license`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`ssn`) REFERENCES `income`(`ssn`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `crime_scene_report` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`date` integer,
	`type` text,
	`description` text,
	`city` text
);
--> statement-breakpoint
CREATE TABLE `facebook_event_checkin` (
	`person_id` integer NOT NULL,
	`event_id` integer NOT NULL,
	`event_name` text,
	`date` integer NOT NULL,
	PRIMARY KEY(`person_id`, `event_id`, `date`),
	FOREIGN KEY (`person_id`) REFERENCES `person`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `get_fit_now_check_in` (
	`membership_id` text NOT NULL,
	`check_in_date` integer NOT NULL,
	`check_in_time` integer NOT NULL,
	`check_out_time` integer,
	PRIMARY KEY(`membership_id`, `check_in_date`, `check_in_time`),
	FOREIGN KEY (`membership_id`) REFERENCES `get_fit_now_member`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `get_fit_now_member` (
	`id` text PRIMARY KEY NOT NULL,
	`person_id` integer,
	`name` text,
	`membership_start_date` integer,
	`membership_status` text,
	FOREIGN KEY (`person_id`) REFERENCES `person`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `income` (
	`ssn` text PRIMARY KEY NOT NULL,
	`annual_income` integer
);
--> statement-breakpoint
CREATE TABLE `interview` (
	`person_id` integer NOT NULL,
	`transcript` text,
	FOREIGN KEY (`person_id`) REFERENCES `person`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `interview_person_id_key` ON `interview` (`person_id`);--> statement-breakpoint
CREATE TABLE `solution` (
	`user` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`value` text
);

*/