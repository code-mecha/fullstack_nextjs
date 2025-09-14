CREATE TABLE `people` (
	`id` int NOT NULL,
	`name` text,
	`gender` text,
	`height` int,
	`mass` float,
	`hair_color` text,
	`planet_id` int,
	`url` text,
	`created_date` timestamp DEFAULT (now()),
	CONSTRAINT `people_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `planet` (
	`id` int NOT NULL,
	`name` text,
	`population` bigint,
	`diameter` int,
	`rotation_period` int,
	`orbital_period` int,
	`created_date` timestamp DEFAULT (now()),
	CONSTRAINT `planet_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `people` ADD CONSTRAINT `people_ibfk_1` FOREIGN KEY (`planet_id`) REFERENCES `planet`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `planet_id` ON `people` (`planet_id`);