ALTER TABLE `game_server_profile` ADD `server_type` varchar(256) DEFAULT 'unknown' NOT NULL;--> statement-breakpoint
ALTER TABLE `game_server_profile` ADD `enabled_features` json;