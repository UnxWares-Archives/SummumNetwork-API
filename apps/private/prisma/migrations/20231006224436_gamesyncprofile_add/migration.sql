/*
  Warnings:

  - You are about to drop the `DATE_ADD(bannedAt, INTERVAL banDuration SECOND)` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UserGameProfile` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `DATE_ADD(bannedAt, INTERVAL banDuration SECOND)` DROP FOREIGN KEY `DATE_ADD(bannedAt, INTERVAL banDuration SECOND)_userUUID_fkey`;

-- DropTable
DROP TABLE `DATE_ADD(bannedAt, INTERVAL banDuration SECOND)`;

-- DropTable
DROP TABLE `UserGameProfile`;

-- CreateTable
CREATE TABLE `GameSyncProfile` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `uuid` VARCHAR(191) NOT NULL,
    `applicationId` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `GameSyncProfile_uuid_key`(`uuid`),
    UNIQUE INDEX `GameSyncProfile_applicationId_key`(`applicationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncProfile` ADD CONSTRAINT `GameSyncProfile_applicationId_fkey` FOREIGN KEY (`applicationId`) REFERENCES `UserApplication`(`applicationId`) ON DELETE RESTRICT ON UPDATE CASCADE;
