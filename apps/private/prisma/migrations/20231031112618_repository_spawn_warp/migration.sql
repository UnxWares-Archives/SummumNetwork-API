-- CreateTable
CREATE TABLE `GameSyncSpawnRepository` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `dimension` JSON NOT NULL,
    `position` JSON NOT NULL,
    `rotation` JSON NOT NULL,
    `syncProfileUuid` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GameSyncWarpRepository` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `dimension` JSON NOT NULL,
    `position` JSON NOT NULL,
    `rotation` JSON NOT NULL,
    `syncProfileUuid` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncSpawnRepository` ADD CONSTRAINT `GameSyncSpawnRepository_syncProfileUuid_fkey` FOREIGN KEY (`syncProfileUuid`) REFERENCES `GameSyncProfile`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GameSyncWarpRepository` ADD CONSTRAINT `GameSyncWarpRepository_syncProfileUuid_fkey` FOREIGN KEY (`syncProfileUuid`) REFERENCES `GameSyncProfile`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
