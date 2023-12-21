-- AlterTable
ALTER TABLE `GameSyncPlayerSkyblockProfile` ADD COLUMN `islandProfileId` INTEGER NULL;

-- CreateTable
CREATE TABLE `GameSyncPlayerIslandSkyblockProfile` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncPlayerSkyblockProfile` ADD CONSTRAINT `GameSyncPlayerSkyblockProfile_islandProfileId_fkey` FOREIGN KEY (`islandProfileId`) REFERENCES `GameSyncPlayerIslandSkyblockProfile`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
