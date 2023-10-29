/*
  Warnings:

  - Added the required column `flags` to the `GameSyncAreaRepository` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `GameSyncAreaRepository` ADD COLUMN `flags` JSON NOT NULL;
