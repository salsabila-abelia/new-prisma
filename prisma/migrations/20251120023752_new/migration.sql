/*
  Warnings:

  - You are about to drop the `parkir` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `parkir`;

-- CreateTable
CREATE TABLE `Parking` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `platNomor` VARCHAR(191) NOT NULL,
    `jenisKendaraan` ENUM('RODA2', 'RODA4') NOT NULL,
    `entryTime` DATETIME(3) NOT NULL,
    `exitTime` DATETIME(3) NULL,
    `durasi` INTEGER NULL,
    `total` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
