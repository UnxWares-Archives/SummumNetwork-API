-- CreateTable
CREATE TABLE `GameSyncAfkLocationRepository` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `dimension` JSON NOT NULL,
    `position` JSON NOT NULL,
    `rotation` JSON NOT NULL,
    `syncProfileUuid` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncAfkLocationRepository` ADD CONSTRAINT `GameSyncAfkLocationRepository_syncProfileUuid_fkey` FOREIGN KEY (`syncProfileUuid`) REFERENCES `GameSyncProfile`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
