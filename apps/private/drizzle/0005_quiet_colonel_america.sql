ALTER TABLE `game_server_island` ADD CONSTRAINT `game_server_island_area_id_unique` UNIQUE(`area_id`);--> statement-breakpoint
ALTER TABLE `game_server_island_team` ADD CONSTRAINT `game_server_island_team_island_id_unique` UNIQUE(`island_id`);--> statement-breakpoint
ALTER TABLE `game_server_island_team` ADD CONSTRAINT `game_server_island_team_owner_id_unique` UNIQUE(`owner_id`);