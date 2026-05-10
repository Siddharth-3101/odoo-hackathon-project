CREATE DATABASE IF NOT EXISTS traveloop_db;
USE traveloop_db;

CREATE TABLE `User` (
    `id` VARCHAR(191) PRIMARY KEY,
    `email` VARCHAR(191) UNIQUE NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `avatarUrl` VARCHAR(191),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL
);

CREATE TABLE `Trip` (
    `id` VARCHAR(191) PRIMARY KEY,
    `title` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191),
    `startDate` DATETIME(3) NOT NULL,
    `endDate` DATETIME(3) NOT NULL,
    `coverImage` VARCHAR(191),
    `visibility` VARCHAR(191) NOT NULL DEFAULT 'PRIVATE',
    `userId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE
);

CREATE TABLE `Itinerary` (
    `id` VARCHAR(191) PRIMARY KEY,
    `tripId` VARCHAR(191) NOT NULL,
    `dayIndex` INT NOT NULL,
    `date` DATETIME(3) NOT NULL,
    FOREIGN KEY (`tripId`) REFERENCES `Trip`(`id`) ON DELETE CASCADE
);

CREATE TABLE `Activity` (
    `id` VARCHAR(191) PRIMARY KEY,
    `itineraryId` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `startTime` DATETIME(3),
    `endTime` DATETIME(3),
    `cost` DOUBLE NOT NULL DEFAULT 0,
    `location` VARCHAR(191),
    `notes` VARCHAR(191),
    FOREIGN KEY (`itineraryId`) REFERENCES `Itinerary`(`id`) ON DELETE CASCADE
);

CREATE TABLE `Budget` (
    `id` VARCHAR(191) PRIMARY KEY,
    `tripId` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `amount` DOUBLE NOT NULL,
    `currency` VARCHAR(191) NOT NULL DEFAULT 'USD',
    FOREIGN KEY (`tripId`) REFERENCES `Trip`(`id`) ON DELETE CASCADE
);

CREATE TABLE `PackingItem` (
    `id` VARCHAR(191) PRIMARY KEY,
    `tripId` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `isPacked` BOOLEAN NOT NULL DEFAULT false,
    FOREIGN KEY (`tripId`) REFERENCES `Trip`(`id`) ON DELETE CASCADE
);

CREATE TABLE `Note` (
    `id` VARCHAR(191) PRIMARY KEY,
    `tripId` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `content` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    FOREIGN KEY (`tripId`) REFERENCES `Trip`(`id`) ON DELETE CASCADE
);

-- Insert a dummy user so we can tie trips to it
INSERT INTO `User` (`id`, `email`, `password`, `name`, `updatedAt`) VALUES ('1', 'user@example.com', 'password', 'Test User', CURRENT_TIMESTAMP(3));
