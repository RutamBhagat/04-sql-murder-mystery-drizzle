-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE `drivers_license` (
	`id` integer,
	`age` integer,
	`height` integer,
	`eye_color` text,
	`hair_color` text,
	`gender` text,
	`plate_number` text,
	`car_make` text,
	`car_model` text,
	CONSTRAINT `drivers_license_pk` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `person` (
	`id` integer,
	`name` text,
	`license_id` integer,
	`address_number` integer,
	`address_street_name` text,
	`ssn` CHAR,
	CONSTRAINT `person_pk` PRIMARY KEY(`id`),
	CONSTRAINT `fk_person_license_id_drivers_license_id_fk` FOREIGN KEY (`license_id`) REFERENCES `drivers_license`(`id`),
	CONSTRAINT `fk_person_ssn_income_ssn_fk` FOREIGN KEY (`ssn`) REFERENCES `income`(`ssn`)
);
--> statement-breakpoint
CREATE TABLE `crime_scene_report` (
	`id` integer AUTOINCREMENT,
	`date` integer,
	`type` text,
	`description` text,
	`city` text,
	CONSTRAINT `crime_scene_report_pk` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `facebook_event_checkin` (
	`person_id` integer NOT NULL,
	`event_id` integer NOT NULL,
	`event_name` text,
	`date` integer NOT NULL,
	CONSTRAINT `facebook_event_checkin_pk` PRIMARY KEY(`person_id`, `event_id`, `date`),
	CONSTRAINT `facebook_event_checkin_person_id_fkey` FOREIGN KEY (`person_id`) REFERENCES `person`(`id`)
);
--> statement-breakpoint
CREATE TABLE `get_fit_now_check_in` (
	`membership_id` text NOT NULL,
	`check_in_date` integer NOT NULL,
	`check_in_time` integer NOT NULL,
	`check_out_time` integer,
	CONSTRAINT `get_fit_now_check_in_pk` PRIMARY KEY(`membership_id`, `check_in_date`, `check_in_time`),
	CONSTRAINT `get_fit_now_check_in_membership_id_fkey` FOREIGN KEY (`membership_id`) REFERENCES `get_fit_now_member`(`id`)
);
--> statement-breakpoint
CREATE TABLE `get_fit_now_member` (
	`id` text NOT NULL,
	`person_id` integer,
	`name` text,
	`membership_start_date` integer,
	`membership_status` text,
	CONSTRAINT `get_fit_now_member_pk` PRIMARY KEY(`id`),
	CONSTRAINT `get_fit_now_member_person_id_fkey` FOREIGN KEY (`person_id`) REFERENCES `person`(`id`)
);
--> statement-breakpoint
CREATE TABLE `income` (
	`ssn` text NOT NULL,
	`annual_income` integer,
	CONSTRAINT `income_pk` PRIMARY KEY(`ssn`)
);
--> statement-breakpoint
CREATE TABLE `interview` (
	`person_id` integer NOT NULL,
	`transcript` text,
	CONSTRAINT `interview_person_id_fkey` FOREIGN KEY (`person_id`) REFERENCES `person`(`id`)
);
--> statement-breakpoint
CREATE TABLE `solution` (
	`user` integer AUTOINCREMENT,
	`value` text,
	CONSTRAINT `solution_pk` PRIMARY KEY(`user`)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `interview_person_id_key` ON `interview` (`person_id`);
*/