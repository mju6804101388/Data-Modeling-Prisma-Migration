CREATE TABLE `bookings` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `room` VARCHAR(20) NOT NULL,
  `bookedBy` VARCHAR(100) NOT NULL,
  `startHour` INTEGER NOT NULL,
  `hours` INTEGER NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `bookings` (`id`, `room`, `bookedBy`, `startHour`, `hours`) VALUES
(1, 'A101', 'สมชาย ใจดี', 9, 1), (2, 'A102', 'สุดา มีสุข', 10, 2),
(3, 'B201', 'วิชัย ตั้งใจ', 13, 2), (4, 'B202', 'มาลี รักเรียน', 8, 1),
(5, 'A101', 'กิตติ พัฒนา', 14, 3), (6, 'A103', 'พรทิพย์ แสงทอง', 11, 1),
(7, 'B201', 'ธนา วงศ์ดี', 15, 2), (8, 'C301', 'อรทัย คำแก้ว', 9, 3),
(9, 'A102', 'นพดล สุขใจ', 16, 2), (10, 'C302', 'จิราภรณ์ รุ่งเรือง', 12, 1);
