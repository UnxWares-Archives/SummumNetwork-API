CREATE TABLE `game_player_skyblock_profile` (
	`id` varchar(36) NOT NULL,
	`player_id` varchar(36) NOT NULL,
	`island_team_id` varchar(36),
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_player_skyblock_profile_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_server_island` (
	`id` varchar(36) NOT NULL,
	`index` int NOT NULL,
	`server_profile_id` varchar(36) NOT NULL,
	`area_id` varchar(36) NOT NULL,
	`level` int NOT NULL,
	`xp` float NOT NULL,
	`blimit_upgrade_level` int NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_server_island_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_server_island_team` (
	`id` varchar(36) NOT NULL,
	`island_id` varchar(36) NOT NULL,
	`max_members` int NOT NULL,
	`owner_id` varchar(36) NOT NULL,
	`privilege` json,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_server_island_team_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `game_player_skyblock_profile` ADD CONSTRAINT `ga_pl_skyblock_profile_pl_id_ga_pl_id_fk` FOREIGN KEY (`player_id`) REFERENCES `game_player`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_player_skyblock_profile` ADD CONSTRAINT `ga_pl_sk_pr_is_team_id_ga_se_island_te_id_fk` FOREIGN KEY (`island_team_id`) REFERENCES `game_server_island_team`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_island` ADD CONSTRAINT `ga_se_is_se_pr_id_ga_se_pr_id_fk` FOREIGN KEY (`server_profile_id`) REFERENCES `game_server_profile`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_island` ADD CONSTRAINT `ga_se_is_ar_id_ga_se_ar_id_fk` FOREIGN KEY (`area_id`) REFERENCES `game_server_area`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_island_team` ADD CONSTRAINT `ga_se_is_te_is_id_game_se_is_id_fk` FOREIGN KEY (`island_id`) REFERENCES `game_server_island`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_island_team` ADD CONSTRAINT `ga_se_is_te_ow_id_ga_pl_skyblock_profile_id_fk` FOREIGN KEY (`owner_id`) REFERENCES `game_player_skyblock_profile`(`id`) ON DELETE cascade ON UPDATE no action;
