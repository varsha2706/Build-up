CREATE TABLE `resume_chunks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`resume_id` varchar(64) NOT NULL,
	`chunk_index` int NOT NULL,
	`content` text NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `resume_chunks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `resume_documents` (
	`id` varchar(64) NOT NULL,
	`file_name` varchar(255) NOT NULL,
	`file_key` varchar(512) NOT NULL,
	`extracted_text` text NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `resume_documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`openId` varchar(64) NOT NULL,
	`name` text,
	`email` varchar(320),
	`loginMethod` varchar(64),
	`role` enum('user','admin') NOT NULL DEFAULT 'user',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastSignedIn` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_openId_unique` UNIQUE(`openId`)
);
--> statement-breakpoint
CREATE INDEX `resume_chunks_resume_id_idx` ON `resume_chunks` (`resume_id`);