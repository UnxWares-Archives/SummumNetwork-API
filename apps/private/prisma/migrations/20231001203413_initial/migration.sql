-- CreateTable
CREATE TABLE `Log` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `ip` VARCHAR(191) NOT NULL DEFAULT '',
    `requestId` INTEGER NOT NULL,
    `responseId` INTEGER NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Log_requestId_key`(`requestId`),
    UNIQUE INDEX `Log_responseId_key`(`responseId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LoggedRequest` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `ipAddress` VARCHAR(191) NOT NULL DEFAULT '',
    `agent` VARCHAR(191) NOT NULL DEFAULT '',
    `method` VARCHAR(191) NOT NULL DEFAULT '',
    `url` VARCHAR(191) NOT NULL DEFAULT '',
    `queryParameters` VARCHAR(191) NOT NULL DEFAULT '',
    `requestHeaders` VARCHAR(191) NOT NULL DEFAULT '',
    `requestBody` VARCHAR(191) NOT NULL DEFAULT '',
    `requestCookies` VARCHAR(191) NOT NULL DEFAULT '',
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LoggedResponse` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `responseStatusCode` INTEGER NOT NULL DEFAULT 0,
    `responseHeaders` VARCHAR(191) NOT NULL DEFAULT '',
    `responseBody` VARCHAR(191) NOT NULL DEFAULT '',
    `responseTime` INTEGER NOT NULL DEFAULT 0,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UserGameProfile` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `uuid` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `UserGameProfile_username_key`(`username`),
    UNIQUE INDEX `UserGameProfile_uuid_key`(`uuid`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DATE_ADD(bannedAt, INTERVAL banDuration SECOND)` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userUUID` VARCHAR(191) NOT NULL,
    `reason` VARCHAR(191) NOT NULL DEFAULT '',
    `bannedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `banDuration` INTEGER NOT NULL,
    `expired` BOOLEAN NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expirationDate` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UserApplication` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `applicationId` VARCHAR(191) NOT NULL,
    `applicationSecret` VARCHAR(191) NOT NULL DEFAULT '',
    `description` VARCHAR(191) NOT NULL DEFAULT '',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `UserApplication_applicationId_key`(`applicationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Privilege` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Privilege_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AuthorizedIp` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `ip` VARCHAR(191) NOT NULL,
    `createdAT` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `AuthorizedIp_ip_key`(`ip`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_PrivilegeToUserApplication` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_PrivilegeToUserApplication_AB_unique`(`A`, `B`),
    INDEX `_PrivilegeToUserApplication_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Log` ADD CONSTRAINT `Log_requestId_fkey` FOREIGN KEY (`requestId`) REFERENCES `LoggedRequest`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Log` ADD CONSTRAINT `Log_responseId_fkey` FOREIGN KEY (`responseId`) REFERENCES `LoggedResponse`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DATE_ADD(bannedAt, INTERVAL banDuration SECOND)` ADD CONSTRAINT `DATE_ADD(bannedAt, INTERVAL banDuration SECOND)_userUUID_fkey` FOREIGN KEY (`userUUID`) REFERENCES `UserGameProfile`(`uuid`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_PrivilegeToUserApplication` ADD CONSTRAINT `_PrivilegeToUserApplication_A_fkey` FOREIGN KEY (`A`) REFERENCES `Privilege`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_PrivilegeToUserApplication` ADD CONSTRAINT `_PrivilegeToUserApplication_B_fkey` FOREIGN KEY (`B`) REFERENCES `UserApplication`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
