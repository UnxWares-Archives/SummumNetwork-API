ALTER TABLE `game_server_island_team` ADD `server_profile_id` varchar(36) NOT NULL;--> statement-breakpoint
ALTER TABLE `game_server_island_team` ADD CONSTRAINT `ga_se_island_team_se_pr_id_ga_se_pr_id_fk` FOREIGN KEY (`server_profile_id`) REFERENCES `game_server_profile`(`id`) ON DELETE cascade ON UPDATE no action;
