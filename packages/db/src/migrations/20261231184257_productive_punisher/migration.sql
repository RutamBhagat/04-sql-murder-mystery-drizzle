PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_get_fit_now_member` (
	`id` text PRIMARY KEY,
	`person_id` integer UNIQUE,
	`name` text,
	`membership_start_date` integer,
	`membership_status` text,
	CONSTRAINT `fk_get_fit_now_member_person_id_person_id_fk` FOREIGN KEY (`person_id`) REFERENCES `person`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_get_fit_now_member`(`id`, `person_id`, `name`, `membership_start_date`, `membership_status`) SELECT `id`, `person_id`, `name`, `membership_start_date`, `membership_status` FROM `get_fit_now_member`;--> statement-breakpoint
DROP TABLE `get_fit_now_member`;--> statement-breakpoint
ALTER TABLE `__new_get_fit_now_member` RENAME TO `get_fit_now_member`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_person` (
	`id` integer PRIMARY KEY,
	`name` text,
	`license_id` integer UNIQUE,
	`address_number` integer,
	`address_street_name` text,
	`ssn` CHAR UNIQUE,
	CONSTRAINT `fk_person_license_id_drivers_license_id_fk` FOREIGN KEY (`license_id`) REFERENCES `drivers_license`(`id`),
	CONSTRAINT `fk_person_ssn_income_ssn_fk` FOREIGN KEY (`ssn`) REFERENCES `income`(`ssn`)
);
--> statement-breakpoint
INSERT INTO `__new_person`(`id`, `name`, `license_id`, `address_number`, `address_street_name`, `ssn`) SELECT `id`, `name`, `license_id`, `address_number`, `address_street_name`, `ssn` FROM `person`;--> statement-breakpoint
DROP TABLE `person`;--> statement-breakpoint
ALTER TABLE `__new_person` RENAME TO `person`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_facebook_event_checkin` (
	`person_id` integer NOT NULL,
	`event_id` integer NOT NULL,
	`event_name` text,
	`date` integer NOT NULL,
	CONSTRAINT `facebook_event_checkin_pk` PRIMARY KEY(`person_id`, `event_id`, `date`),
	CONSTRAINT `fk_facebook_event_checkin_person_id_person_id_fk` FOREIGN KEY (`person_id`) REFERENCES `person`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_facebook_event_checkin`(`person_id`, `event_id`, `event_name`, `date`) SELECT `person_id`, `event_id`, `event_name`, `date` FROM `facebook_event_checkin`;--> statement-breakpoint
DROP TABLE `facebook_event_checkin`;--> statement-breakpoint
ALTER TABLE `__new_facebook_event_checkin` RENAME TO `facebook_event_checkin`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_get_fit_now_check_in` (
	`membership_id` text NOT NULL,
	`check_in_date` integer NOT NULL,
	`check_in_time` integer NOT NULL,
	`check_out_time` integer,
	CONSTRAINT `get_fit_now_check_in_pk` PRIMARY KEY(`membership_id`, `check_in_date`, `check_in_time`),
	CONSTRAINT `fk_get_fit_now_check_in_membership_id_get_fit_now_member_id_fk` FOREIGN KEY (`membership_id`) REFERENCES `get_fit_now_member`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_get_fit_now_check_in`(`membership_id`, `check_in_date`, `check_in_time`, `check_out_time`) SELECT `membership_id`, `check_in_date`, `check_in_time`, `check_out_time` FROM `get_fit_now_check_in`;--> statement-breakpoint
DROP TABLE `get_fit_now_check_in`;--> statement-breakpoint
ALTER TABLE `__new_get_fit_now_check_in` RENAME TO `get_fit_now_check_in`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_interview` (
	`person_id` integer NOT NULL,
	`transcript` text,
	CONSTRAINT `fk_interview_person_id_person_id_fk` FOREIGN KEY (`person_id`) REFERENCES `person`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_interview`(`person_id`, `transcript`) SELECT `person_id`, `transcript` FROM `interview`;--> statement-breakpoint
DROP TABLE `interview`;--> statement-breakpoint
ALTER TABLE `__new_interview` RENAME TO `interview`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `interview_person_id_key` ON `interview` (`person_id`);