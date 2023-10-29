-- CreateTable
CREATE TABLE `GameSyncAreaRepository` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `priority` INTEGER NOT NULL,
    `time` INTEGER NOT NULL,
    `overrideTime` BOOLEAN NOT NULL,
    `weather` VARCHAR(191) NOT NULL,
    `overrideWeather` BOOLEAN NOT NULL,
    `dimension` JSON NOT NULL,
    `aPosition` JSON NOT NULL,
    `bPosition` JSON NOT NULL,
    `syncProfileUuid` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GameSyncAreaRepository` ADD CONSTRAINT `GameSyncAreaRepository_syncProfileUuid_fkey` FOREIGN KEY (`syncProfileUuid`) REFERENCES `GameSyncProfile`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
