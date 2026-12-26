-- Back up your Jyotish Sansar database before running this script.
-- Creates only the new Ask an Astrologer table; it does not modify users or appointments.
CREATE TABLE IF NOT EXISTS `questions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `question` text NOT NULL,
  `assignedAstrologerId` int DEFAULT NULL,
  `answer` text DEFAULT NULL,
  `status` enum('pending','claimed','answered') NOT NULL DEFAULT 'pending',
  `claimedAt` datetime DEFAULT NULL,
  `lastTypingAt` datetime DEFAULT NULL,
  `answeredAt` datetime DEFAULT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`),
  KEY `IDX_questions_userId` (`userId`),
  KEY `IDX_questions_assignedAstrologerId` (`assignedAstrologerId`),
  KEY `IDX_questions_status_createdAt` (`status`,`createdAt`),
  CONSTRAINT `FK_questions_user` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `FK_questions_astrologer` FOREIGN KEY (`assignedAstrologerId`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
