CREATE TABLE `game_player_ban` (
	`id` varchar(36) NOT NULL,
	`banned_until` datetime NOT NULL,
	`reason` text,
	`banned_by` varchar(36) NOT NULL,
	`player_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_player_ban_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_player` (
	`id` varchar(36) NOT NULL,
	`name` varchar(256) NOT NULL,
	`last_login` datetime,
	`patreon_is_patron` boolean,
	`patreon_type` varchar(256),
	`patreon_until` datetime,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_player_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_server_afk_location` (
	`id` varchar(36) NOT NULL,
	`dimension` json NOT NULL,
	`position` json NOT NULL,
	`rotation` json NOT NULL,
	`server_profile_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_server_afk_location_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_server_area` (
	`id` varchar(36) NOT NULL,
	`name` varchar(256) NOT NULL,
	`priority` int NOT NULL,
	`time` int NOT NULL,
	`override_time` boolean NOT NULL,
	`weather` varchar(256) NOT NULL,
	`override_weather` boolean NOT NULL,
	`flags` json NOT NULL,
	`dimension` json NOT NULL,
	`a_position` json NOT NULL,
	`b_position` json NOT NULL,
	`server_profile_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_server_area_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_server_spawn` (
	`id` varchar(36) NOT NULL,
	`dimension` json NOT NULL,
	`position` json NOT NULL,
	`rotation` json NOT NULL,
	`server_profile_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_server_spawn_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_server_warp` (
	`id` varchar(36) NOT NULL,
	`name` varchar(256) NOT NULL,
	`dimension` json NOT NULL,
	`position` json NOT NULL,
	`rotation` json NOT NULL,
	`server_profile_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_server_warp_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `game_server_profile` (
	`id` varchar(36) NOT NULL,
	`application_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `game_server_profile_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `application` (
	`id` varchar(36) NOT NULL,
	`secret` varchar(255) NOT NULL,
	`description` varchar(255),
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `application_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `privilege` (
	`id` varchar(36) NOT NULL,
	`name` varchar(100) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `privilege_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `application_privilege` (
	`application_id` varchar(36) NOT NULL,
	`privilege_id` varchar(36) NOT NULL,
	CONSTRAINT `application_privilege_application_id_privilege_id_pk` PRIMARY KEY(`application_id`,`privilege_id`)
);
--> statement-breakpoint
CREATE TABLE `authorized_ip` (
	`id` varchar(36) NOT NULL,
	`ip` varchar(50) NOT NULL,
	CONSTRAINT `authorized_ip_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `log` (
	`id` varchar(36) NOT NULL,
	`ip` varchar(50) NOT NULL,
	`request_id` varchar(36) NOT NULL,
	`response_id` varchar(36) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `log_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `logged_request` (
	`id` varchar(36) NOT NULL,
	`ip` varchar(50) NOT NULL,
	`agent` varchar(255) NOT NULL,
	`method` varchar(50) NOT NULL,
	`url` varchar(255) NOT NULL,
	`query_params` json,
	`headers` json,
	`body` json,
	`cookies` json,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `logged_request_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `logged_response` (
	`id` varchar(36) NOT NULL,
	`status_code` int NOT NULL,
	`headers` json,
	`body` json,
	`response_time` int NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `logged_response_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `game_player_ban` ADD CONSTRAINT `ga_pl_ban_pl_id_ga_pl_id_fk` FOREIGN KEY (`player_id`) REFERENCES `game_player`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_afk_location` ADD CONSTRAINT `ga_se_afk_loc_se_pr_id_ga_se_pr_id_fk` FOREIGN KEY (`server_profile_id`) REFERENCES `game_server_profile`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_area` ADD CONSTRAINT `ga_se_area_se_pr_id_ga_se_pr_id_fk` FOREIGN KEY (`server_profile_id`) REFERENCES `game_server_profile`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_spawn` ADD CONSTRAINT `ga_se_spawn_se_pr_id_ga_se_pr_id_fk` FOREIGN KEY (`server_profile_id`) REFERENCES `game_server_profile`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_warp` ADD CONSTRAINT `ga_se_warp_se_pr_id_ga_se_pr_id_fk` FOREIGN KEY (`server_profile_id`) REFERENCES `game_server_profile`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `game_server_profile` ADD CONSTRAINT `ga_se_profile_app_id_app_id_fk` FOREIGN KEY (`application_id`) REFERENCES `application`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `application_privilege` ADD CONSTRAINT `app_privilege_app_id_app_id_fk` FOREIGN KEY (`application_id`) REFERENCES `application`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `application_privilege` ADD CONSTRAINT `app_privilege_pr_id_pr_id_fk` FOREIGN KEY (`privilege_id`) REFERENCES `privilege`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `log` ADD CONSTRAINT `log_request_id_logged_request_id_fk` FOREIGN KEY (`request_id`) REFERENCES `logged_request`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `log` ADD CONSTRAINT `log_response_id_logged_response_id_fk` FOREIGN KEY (`response_id`) REFERENCES `logged_response`(`id`) ON DELETE no action ON UPDATE no action;
