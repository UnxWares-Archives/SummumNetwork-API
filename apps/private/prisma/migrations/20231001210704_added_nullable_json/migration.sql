-- AlterTable
ALTER TABLE `LoggedRequest` MODIFY `queryParameters` JSON NULL,
    MODIFY `requestHeaders` JSON NULL,
    MODIFY `requestBody` JSON NULL,
    MODIFY `requestCookies` JSON NULL;

-- AlterTable
ALTER TABLE `LoggedResponse` MODIFY `responseHeaders` JSON NULL,
    MODIFY `responseBody` JSON NULL;
