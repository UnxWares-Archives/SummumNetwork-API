-- CreateTable
CREATE TABLE `GameSyncPlayerSkyblockProfile` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `playerUuid` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `GameSyncPlayerSkyblockProfile_playerUuid_key`(`playerUuid`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncPlayerSkyblockProfile` ADD CONSTRAINT `GameSyncPlayerSkyblockProfile_playerUuid_fkey` FOREIGN KEY (`playerUuid`) REFERENCES `GameSyncPlayerData`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
