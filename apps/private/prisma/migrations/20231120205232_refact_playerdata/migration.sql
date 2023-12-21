/*
  Warnings:

  - You are about to drop the `GameSyncPlayerRepository` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `GameSyncPlayerRepository` DROP FOREIGN KEY `GameSyncPlayerRepository_syncProfileUuid_fkey`;

-- DropTable
DROP TABLE `GameSyncPlayerRepository`;

-- CreateTable
CREATE TABLE `GameSyncPlayerData` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `uuid` VARCHAR(191) NOT NULL,
    `syncProfileUuid` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `GameSyncPlayerData_uuid_key`(`uuid`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncPlayerData` ADD CONSTRAINT `GameSyncPlayerData_syncProfileUuid_fkey` FOREIGN KEY (`syncProfileUuid`) REFERENCES `GameSyncProfile`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
