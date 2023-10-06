/*
  Warnings:

  - You are about to alter the column `queryParameters` on the `LoggedRequest` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Json`.
  - You are about to alter the column `requestHeaders` on the `LoggedRequest` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Json`.
  - You are about to alter the column `requestBody` on the `LoggedRequest` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Json`.
  - You are about to alter the column `requestCookies` on the `LoggedRequest` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Json`.
  - You are about to alter the column `responseHeaders` on the `LoggedResponse` table. The data in that column could be lost. The data in that column will be cast from `Text` to `Json`.
  - You are about to alter the column `responseBody` on the `LoggedResponse` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Json`.

*/
-- AlterTable
ALTER TABLE `LoggedRequest` MODIFY `queryParameters` JSON NOT NULL,
    MODIFY `requestHeaders` JSON NOT NULL,
    MODIFY `requestBody` JSON NOT NULL,
    MODIFY `requestCookies` JSON NOT NULL;

-- AlterTable
ALTER TABLE `LoggedResponse` MODIFY `responseHeaders` JSON NOT NULL,
    MODIFY `responseBody` JSON NOT NULL;
