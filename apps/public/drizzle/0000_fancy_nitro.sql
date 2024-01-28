CREATE TABLE `game_launcher_instance_game_launcher_instance_link` (
	`instance_id` varchar(36) NOT NULL,
	`link_id` varchar(36) NOT NULL,
	CONSTRAINT `game_launcher_instance__instance_link_instance_id_link_id_pk` PRIMARY KEY(`instance_id`,`link_id`)
);
--> statement-breakpoint
CREATE TABLE `game_launcher_instance_link` (
	`id` varchar(36) NOT NULL,
	`icon` varchar(255) NOT NULL,
	`url` varchar(255) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_launcher_instance_link_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_launcher_instance` (
	`id` varchar(36) NOT NULL,
	`title` varchar(72) NOT NULL,
	`update_id` varchar(36) NOT NULL,
	`logo` varchar(255) NOT NULL,
	`icon` varchar(255) NOT NULL,
	`changelog` varchar(255) NOT NULL,
	`manifest_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_launcher_instance_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_launcher_manifest` (
	`id` varchar(36) NOT NULL,
	`launcher_version` int NOT NULL,
	`launcher_checksum` varchar(256) NOT NULL,
	`launcher_size` int NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_launcher_manifest_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `game_launcher_instance_game_launcher_instance_link` ADD CONSTRAINT `launcher_instance__instance_link_instance_id_instance_id_fk` FOREIGN KEY (`instance_id`) REFERENCES `game_launcher_instance`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_launcher_instance_game_launcher_instance_link` ADD CONSTRAINT `instance_game_launcher_instance_link_id_instance_link_id_fk` FOREIGN KEY (`link_id`) REFERENCES `game_launcher_instance_link`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_launcher_instance` ADD CONSTRAINT `game_launcher_instance_manifest_id_game_launcher_manifest_id_fk` FOREIGN KEY (`manifest_id`) REFERENCES `game_launcher_manifest`(`id`) ON DELETE cascade ON UPDATE no action;
