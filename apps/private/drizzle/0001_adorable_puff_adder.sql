ALTER TABLE `game_player` MODIFY COLUMN `name` varchar(256);--> statement-breakpoint
ALTER TABLE `game_server_area` ADD `is_default` boolean NOT NULL;