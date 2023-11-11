-- CreateTable
CREATE TABLE `GameSyncPlayerRepository` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `uuid` VARCHAR(191) NOT NULL,
    `syncProfileUuid` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `GameSyncPlayerRepository_uuid_key`(`uuid`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncPlayerRepository` ADD CONSTRAINT `GameSyncPlayerRepository_syncProfileUuid_fkey` FOREIGN KEY (`syncProfileUuid`) REFERENCES `GameSyncProfile`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
