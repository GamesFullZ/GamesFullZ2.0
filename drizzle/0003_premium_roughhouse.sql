ALTER TABLE `games` ADD `description` text;--> statement-breakpoint
ALTER TABLE `games` ADD `views` integer DEFAULT 0 NOT NULL;