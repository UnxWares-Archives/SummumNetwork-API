/*
  Warnings:

  - You are about to drop the `GameSyncPlayerData` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `GameSyncPlayerIslandSkyblockProfile` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `GameSyncPlayerSkyblockProfile` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `GameSyncPlayerData` DROP FOREIGN KEY `GameSyncPlayerData_syncProfileUuid_fkey`;

-- DropForeignKey
ALTER TABLE `GameSyncPlayerSkyblockProfile` DROP FOREIGN KEY `GameSyncPlayerSkyblockProfile_islandProfileId_fkey`;

-- DropForeignKey
ALTER TABLE `GameSyncPlayerSkyblockProfile` DROP FOREIGN KEY `GameSyncPlayerSkyblockProfile_playerUuid_fkey`;

-- DropTable
DROP TABLE `GameSyncPlayerData`;

-- DropTable
DROP TABLE `GameSyncPlayerIslandSkyblockProfile`;

-- DropTable
DROP TABLE `GameSyncPlayerSkyblockProfile`;

-- CreateTable
CREATE TABLE `Player` (
    `uuid` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `lastLogin` DATETIME(3) NOT NULL,
    `patreon_isPatron` BOOLEAN NOT NULL,
    `patreon_type` VARCHAR(191) NOT NULL,
    `patreon_until` DATETIME(3) NOT NULL,
    `skyblockProfileUuid` VARCHAR(191) NOT NULL,
    `apocalypseProfileUuid` VARCHAR(191) NOT NULL,
    `survivalProfileUuid` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Player_uuid_key`(`uuid`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PlayerBan` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `playerUuid` VARCHAR(191) NOT NULL,
    `bannedUntil` DATETIME(3) NOT NULL,
    `reason` VARCHAR(191) NOT NULL,
    `bannedBy` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `PlayerBan` ADD CONSTRAINT `PlayerBan_playerUuid_fkey` FOREIGN KEY (`playerUuid`) REFERENCES `Player`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
